# CLAUDE.md

中文个人博客「Kittiwake」，基于 [AstroPaper v7.2.1](https://github.com/satnaing/astro-paper)（MIT）定制。内容优先，改动克制。

## 常用命令

```bash
pnpm dev            # 本地开发（draft 文章可见）
pnpm build          # astro check + 构建 + pagefind 索引（CI 同款）
pnpm lint           # ESLint
pnpm format:check   # Prettier 检查（CI 会卡，提交前先 pnpm format）
pnpm check:content  # frontmatter 分类约定校验（提交前必跑）
```

## 内容规范（最重要）

文章放在 `src/content/posts/<分类>/`，**目录即 URL 路径**（`work/my-post.md` → `/posts/work/my-post`）：

| 目录 | 分类标签 | 内容 |
| ---- | -------- | ---- |
| `work/` | 工作 | 项目复盘、职场记录、方法 |
| `life/` | 生活 | 随笔、见闻 |
| `learning/` | 学习 | 学习笔记、技术钻研 |
| `thoughts/` | 感悟 | 所思所想、复盘 |

写新文章：复制 `templates/post-template.md` 到对应分类目录，规则：

1. **文件名 = URL slug**，英文 kebab-case（`my-first-post.md`）
2. **frontmatter 的 `tags[0]` 必须是分类标签**（工作/生活/学习/感悟），`check:content` 会强制校验，目录与标签必须匹配
3. **`tags[1:]` 从标签词表选**：`src/data/tags.json`（技术方向/兴趣爱好/持续学习三组），词表外标签校验脚本会提醒；新方向先加词表再用
4. `draft: true` 时对外不可见（dev 模式除外）；发布 = 改为 `false` 并提交
5. `title`/`description` 必填；description 是列表页摘要，一两句话
6. 分类定义的单一事实源：`src/data/categories.json`；标签词表：`src/data/tags.json`（`/tags` 页按词表分组展示，未使用的灰显；About 页有「我的标签」墙，两处随词表同步维护）

## 代码结构

- `astro-paper.config.ts` — 站点/功能/社交配置，**改站点信息只动这里**
- `astro.config.ts` — Astro 配置（i18n: `zh-CN`，无 URL 前缀；字体带 CJK 回退）
- `src/i18n/lang/zh-CN.ts` — 全部 UI 文案；改文案先改 `src/i18n/types.ts`（若加新 key）
- `src/pages/categories.astro` — 自定义分类页（链接到各分类的 tag 聚合页）
- `src/styles/theme.css` — 深浅主题色（Tailwind v4 `@theme`，用 `bg-muted`/`border-border`/`text-accent` 等语义类，**不要写死颜色**）
- `src/content/config.ts` — frontmatter zod schema

## 已知限制与决策

- **动态 OG 图已关闭**（`dynamicOgImage: false`）：satori 用 Google Sans Code 无中文字形。换静态图改 `public/default-og.jpg`。若要开启需为 satori 提供 CJK 字体
- 中文标签经 `slugifyStr` 的 kebabcase 分支保留原字符，URL 可用
- 搜索用 pagefind 1.6（支持中文分词），索引在 build 时生成并复制到 `public/pagefind/`
- 社交图标在 `src/assets/icons/socials/`（zhihu/douyin/xiaohongshu/weibo 已备好，名称即文件名）；
  新增平台 = 放图标 + 在 `astro-paper.config.ts` 的 socials 里加条目
- 社交链接的国内账号（知乎/抖音/小红书）在 config 中以注释占位，用户开通后填链接取消注释

## Git 与部署

- 本目录是 orca worktree（父仓库 `~/orca/projects/person-blog`），特性分支开发，**推送用 `git push origin HEAD:main`**
- 远端 `main` 即部署分支：GitHub Actions（`.github/workflows/deploy.yml`）push 即构建部署到 GitHub Pages
- 站点地址：https://404notfoundhh.github.io/
- 提交信息用 conventional commits（feat/fix/docs/chore…），内容新增可用 `docs: 发布 <标题>`

## 改动纪律

- 优先改配置和数据，其次改文案，最后才改组件——降低未来同步上游主题的冲突面
- 改 `.astro`/`.ts` 后必须 `pnpm build` 通过才能提交
- 新增内容不需要跑 lint，但 `check:content` 必须绿
