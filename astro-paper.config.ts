import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://404notfoundhh.github.io/",
    title: "Kittiwake",
    description: "个人博客 —— 工作、生活、学习与感悟的沉淀之地。",
    author: "Jiangdianyin",
    profile: "https://github.com/404notfoundhh",
    ogImage: "default-og.jpg",
    lang: "zh-CN",
    timezone: "Asia/Shanghai",
    dir: "ltr",
  },
  posts: {
    perPage: 8,
    perIndex: 4,
  },
  features: {
    lightAndDarkMode: true,
    // 动态 OG 图当前使用 Google Sans Code 字体（不含中文字形），
    // 中文标题会渲染为空白方块，因此暂时关闭，使用 public/default-og.jpg。
    dynamicOgImage: false,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: true,
      url: "https://github.com/404notfoundhh/404notfoundhh.github.io/edit/main/",
    },
    search: "pagefind",
    toc: true,
  },
  socials: [{ name: "github", url: "https://github.com/404notfoundhh" }],
  shareLinks: [
    { name: "x", url: "https://x.com/intent/post?url=" },
    { name: "telegram", url: "https://t.me/share/url?url=" },
    { name: "mail", url: "mailto:?subject=推荐一篇文章&body=" },
  ],
});
