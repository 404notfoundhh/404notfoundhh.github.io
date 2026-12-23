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

文章放在 `src/content/posts/<分类>/`，**目录即 URL 路径**（`ai/my-post.md` → `/posts/ai/my-post`）：

| 目录 | 分类标签 | 内容 |
| ---- | -------- | ---- |
| `ai/` | AI 应用开发 | 一次 Agent 请求等了六分钟，时间花在哪儿了？从这类具体问题出发，聊工具调用、多智能体协作和线上排查。 |
| `learning/` | 算法学习 | 把没想明白的算法拆成一个小例子，先用纸笔走一遍，再写代码验证。从数据结构一路学到模型背后的原理。 |
| `fullstack/` | 全栈开发 & 部署 | 从浏览器发出请求，到服务端读写数据，再到代码上线。这里记录把一个想法做成可用产品的过程。 |
| `thoughts/` | 职业成长 | 做了五年前端，为什么决定换个方向？记录做选择时的犹豫，也回头看看，哪些经验带到了下一份工作里。 |
| `life/` | 生活记录 | 第一次去崇礼滑雪，健身时的一点进步，还有路上想停下来拍张照的瞬间。 |

写新文章：复制 `templates/post-template.md` 到对应分类目录，规则：

1. **文件名 = URL slug**，英文 kebab-case（`my-first-post.md`）
2. **frontmatter 的 `tags[0]` 必须是分类标签**（新文章使用 categories.json 的 label，历史文章可保留 legacyLabel），`check:content` 会强制校验，目录与标签必须匹配
3. **`tags[1:]` 从标签词表选**：`src/data/tags.json`（技术方向/兴趣爱好/持续学习三组），词表外标签校验脚本会提醒；新方向先加词表再用
4. `draft: true` 时对外不可见（dev 模式除外）；发布 = 改为 `false` 并提交
5. `title`/`description` 必填；description 是列表页摘要，一两句话
6. 分类定义的单一事实源：`src/data/categories.json`；标签词表：`src/data/tags.json`（`/tags` 页按词表分组展示，只显示已有公开文章的标签）

## 代码结构

- `astro-paper.config.ts` — 站点/功能/社交配置，**改站点信息只动这里**
- `astro.config.ts` — Astro 配置（i18n: `zh-CN`，无 URL 前缀；字体带 CJK 回退）
- `src/i18n/lang/zh-CN.ts` — 全部 UI 文案；改文案先改 `src/i18n/types.ts`（若加新 key）
- `src/pages/categories.astro` — 自定义分类页（链接到 /categories/<key>/，空栏目也会生成页面）
- `src/styles/theme.css` — 深浅主题色（Tailwind v4 `@theme`，用 `bg-muted`/`border-border`/`text-accent` 等语义类，**不要写死颜色**）
- `src/content/config.ts` — frontmatter zod schema

## 已知限制与决策

- 文章 `cover` 填相对图片路径，用于列表缩略图、文章头图及默认分享图，可另设 `ogImage` 覆盖分享图。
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
