#!/usr/bin/env node
/* eslint-disable no-console -- CLI 工具，console 即输出接口 */
/**
 * 内容 frontmatter 校验脚本（零依赖）。
 *
 * 校验规则：
 * 1. 每篇文章必须有非空的 title、description、pubDatetime
 * 2. tags 必须存在，且第一个标签必须是categories.json 中的分类之一
 * 3. 文件必须放在与分类对应的目录下
 * 4. posts 目录下不允许游离文件（非 .md/.mdx 且非图片）：内容系统不会加载它们
 *
 * 结构性错误（类型错误、缺字段导致 schema 不过）由 astro build 的
 * zod schema 校验兜底；本脚本聚焦分类约定。
 */

import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, dirname } from "node:path";

const POSTS_DIR = "src/content/posts";
const CATEGORIES_FILE = "src/data/categories.json";
const TAGS_FILE = "src/data/tags.json";
const IMAGE_PATTERN = /\.(png|jpe?g|webp|svg|gif|avif|mp4|webm)$/i;

const { categories } = JSON.parse(readFileSync(CATEGORIES_FILE, "utf-8"));
const labelToKey = new Map(categories.map(({ label, key }) => [label, key]));
// Older posts may still carry their original category name.
for (const { key, legacyLabel } of categories) {
  if (legacyLabel) labelToKey.set(legacyLabel, key);
}
const keyToLabel = new Map(categories.map(({ label, key }) => [key, label]));

const { groups } = JSON.parse(readFileSync(TAGS_FILE, "utf-8"));
const registeredTags = new Set(groups.flatMap(({ tags }) => tags));

/** 递归收集 md/mdx 文件（跳过下划线开头的目录）。 */
function collectMarkdownFiles(dir) {
  const files = [];
  for (const name of readdirSync(dir)) {
    const fullPath = join(dir, name);
    if (statSync(fullPath).isDirectory()) {
      if (!name.startsWith("_") && !name.startsWith(".")) {
        files.push(...collectMarkdownFiles(fullPath));
      }
      continue;
    }
    if (/\.(md|mdx)$/.test(name) && !name.startsWith("_")) {
      files.push(fullPath);
    }
  }
  return files;
}

/** 递归收集非 md/mdx、非图片资源的游离文件（内容系统不会加载它们）。 */
function collectStrayFiles(dir) {
  const strays = [];
  for (const name of readdirSync(dir)) {
    const fullPath = join(dir, name);
    if (statSync(fullPath).isDirectory()) {
      if (!name.startsWith("_") && !name.startsWith(".")) {
        strays.push(...collectStrayFiles(fullPath));
      }
      continue;
    }
    if (!IMAGE_PATTERN.test(name) && !/\.(md|mdx)$/.test(name) && !name.startsWith(".")) {
      strays.push(fullPath);
    }
  }
  return strays;
}

/** 提取 frontmatter 文本块（第一对 --- 之间的内容）。 */
function extractFrontmatter(source) {
  const lines = source.split(/\r?\n/);
  if (lines[0]?.trim() !== "---") return null;
  const end = lines.findIndex((line, i) => i > 0 && line.trim() === "---");
  if (end === -1) return null;
  return lines.slice(1, end);
}

/** 读取标量字段值，支持引号值与折行/缩进续行（值为空的简单情况）。 */
function readScalar(frontmatterLines, key) {
  const keyIndex = frontmatterLines.findIndex(line =>
    new RegExp(`^${key}:\\s*(.*)$`).test(line)
  );
  if (keyIndex === -1) return undefined;
  const value = frontmatterLines[keyIndex].replace(
    new RegExp(`^${key}:\\s*`),
    ""
  );
  if (value.trim() !== "") {
    return value.trim().replace(/^["']|["']$/g, "");
  }
  // 值为空：接受后续缩进行作为多行值（> 或纯缩进续行）
  const continuation = [];
  for (let i = keyIndex + 1; i < frontmatterLines.length; i += 1) {
    const next = frontmatterLines[i];
    if (next === undefined || (next !== "" && !/^\s/.test(next))) break;
    if (next.trim() !== "") continuation.push(next.trim());
  }
  return continuation.length > 0 ? continuation.join(" ") : "";
}

/** 读取 tags 列表，支持块列表（- x）与行内列表（[x, y]）两种写法。 */
function readTags(frontmatterLines) {
  const keyIndex = frontmatterLines.findIndex(line => /^tags:/.test(line));
  if (keyIndex === -1) return undefined;
  const inline = frontmatterLines[keyIndex].replace(/^tags:\s*/, "").trim();
  if (inline.startsWith("[")) {
    return inline
      .replace(/^\[|\]$/g, "")
      .split(",")
      .map(tag => tag.trim().replace(/^["']|["']$/g, ""))
      .filter(tag => tag !== "");
  }
  const tags = [];
  for (let i = keyIndex + 1; i < frontmatterLines.length; i += 1) {
    const line = frontmatterLines[i];
    if (line === undefined || !/^\s*-\s+/.test(line)) break;
    tags.push(line.replace(/^\s*-\s+/, "").trim().replace(/^["']|["']$/g, ""));
  }
  return tags;
}

const errors = [];
const warnings = [];
const files = collectMarkdownFiles(POSTS_DIR);

for (const stray of collectStrayFiles(POSTS_DIR)) {
  errors.push(
    `${relative(process.cwd(), stray)}: 游离文件（非 .md/.mdx 且非图片），内容系统不会加载它 —— 文件名是否忘了 .md 后缀？`
  );
}

for (const file of files) {
  const relPath = relative(process.cwd(), file);
  const source = readFileSync(file, "utf-8");
  const frontmatter = extractFrontmatter(source);

  if (frontmatter === null) {
    errors.push(`${relPath}: 缺少 frontmatter（第一行必须是 ---）`);
    continue;
  }

  for (const key of ["title", "description", "pubDatetime"]) {
    const value = readScalar(frontmatter, key);
    if (value === undefined || value === "") {
      errors.push(`${relPath}: frontmatter 缺少必填字段 ${key}`);
    }
  }

  const tags = readTags(frontmatter);
  if (tags === undefined || tags.length === 0) {
    errors.push(`${relPath}: 缺少 tags，且第一个标签必须是分类`);
    continue;
  }

  const firstTag = tags[0];
  const categoryKey = labelToKey.get(firstTag);
  if (categoryKey === undefined) {
    errors.push(
      `${relPath}: 第一个标签「${firstTag}」不是合法分类（${[...labelToKey.keys()].join(" / ")}）`
    );
    continue;
  }

  const dirName = dirname(relPath).split("/").pop();
  if (dirName !== categoryKey) {
    errors.push(
      `${relPath}: 文件应放在 ${categoryKey}/ 目录（第一个标签为「${keyToLabel.get(categoryKey)}」），当前目录为 ${dirName}`
    );
  }

  // 词表外的标签给温和提醒（不阻断），避免同义标签分裂
  for (const tag of tags.slice(1)) {
    if (!registeredTags.has(tag)) {
      warnings.push(
        `${relPath}: 标签「${tag}」不在词表中（如需保留可在 src/data/tags.json 添加）`
      );
    }
  }
}

if (errors.length > 0) {
  console.error(`✖ 内容校验失败（${errors.length} 处）：\n`);
  for (const error of errors) {
    console.error(`  - ${error}`);
  }
  process.exit(1);
}

for (const warning of warnings) {
  console.warn(`  ⚠ ${warning}`);
}

console.log(
  `✔ 内容校验通过：${files.length} 篇文章 frontmatter 合规` +
    (warnings.length > 0 ? `（${warnings.length} 条标签提醒）` : "") +
    "。"
);
