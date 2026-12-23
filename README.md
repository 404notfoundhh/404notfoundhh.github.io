# Kittiwake

Evan 的个人博客，写 AI 应用开发、算法学习、全栈开发与部署、职业成长和生活记录。

- 站点：<https://404notfoundhh.github.io/>
- 基于 [Astro](https://astro.build/) 与开源主题 [AstroPaper](https://github.com/satnaing/astro-paper)（MIT）定制
- 部署：GitHub Actions 自动构建，GitHub Pages 托管

## 本地开发

```bash
pnpm install
pnpm dev          # http://localhost:4321
pnpm build        # 完整构建（CI 同款）
```

## 写一篇新文章

1. 复制 `templates/post-template.md` 到 `src/content/posts/` 下对应分类目录
   （`ai/`、`learning/`、`fullstack/`、`thoughts/`、`life/`），把第一个标签改为对应的分类名。
2. 填写标题、摘要、正文，文件名用英文 kebab-case（即 URL）
3. 可选的 `cover` 使用相对于文章的本地图片路径，自动生成缩略图、正文头图与分享图。
4. 把 `draft` 改为 `false`，提交推送即自动发布

```bash
pnpm check:content   # 提交前校验 frontmatter 分类约定
```

分类与标签约定、全部命令、代码结构说明见 [CLAUDE.md](./CLAUDE.md)。

## 致谢

- [AstroPaper](https://github.com/satnaing/astro-paper) by Sat Naing — 站点骨架与本仓库的起点
