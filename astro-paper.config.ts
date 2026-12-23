import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://404notfoundhh.github.io/",
    title: "Kittiwake",
    description: "Evan 的个人博客，写 AI Agent、算法和全栈开发，也记录职业选择、滑雪、旅行与健身。",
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
  // 国内平台账号：开通后取消对应注释并填入真实主页链接（图标已就绪，无需改代码）
  socials: [
    { name: "github", url: "https://github.com/404notfoundhh" },
    // { name: "zhihu", url: "https://www.zhihu.com/people/<你的知乎id>", linkTitle: "知乎" },
    // { name: "douyin", url: "https://www.douyin.com/user/<你的抖音id>", linkTitle: "抖音" },
    // { name: "xiaohongshu", url: "https://www.xiaohongshu.com/user/profile/<你的id>", linkTitle: "小红书" },
  ],
  shareLinks: [
    { name: "weibo", url: "https://service.weibo.com/share/share.php?url=", linkTitle: "分享到微博" },
    { name: "x", url: "https://x.com/intent/post?url=", linkTitle: "分享到 X" },
    { name: "mail", url: "mailto:?subject=推荐一篇文章&body=" },
  ],
});
