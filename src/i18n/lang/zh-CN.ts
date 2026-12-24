import type { UIStrings } from "../types";

export default {
  nav: {
    home: "首页",
    posts: "文章",
    tags: "标签",
    categories: "分类",
    about: "关于我",
    archives: "归档",
    search: "搜索",
  },
  post: {
    publishedAt: "发布于",
    updatedAt: "更新于",
    sharePostIntro: "分享这篇文章：",
    sharePostOn: "分享到 {{platform}}",
    sharePostViaEmail: "通过邮件分享",
    tagLabel: "标签",
    backToTop: "回到顶部",
    tableOfContents: "目录",
    goBack: "返回",
    editPage: "编辑此页",
    previousPost: "上一篇",
    nextPost: "下一篇",
  },
  pagination: {
    prev: "上一页",
    next: "下一页",
    page: "第",
  },
  home: {
    technology: "技术与学习",
    experiences: "成长与生活",
    greeting: "你好，我是 Evan。",
    intro: "做了五年前端，2026 年开始做 AI Agent。",
    journal: "写下工作里反复琢磨的问题，也记下雪场、旅途和健身房里的日常。",
    emptyCategory: "这个栏目还没有发布文章。",
    fromOtherSections: "读读其他栏目",
    socialLinks: "社交链接",
    featured: "精选文章",
    recentPosts: "最近文章",
    allPosts: "全部文章",
  },
  footer: {
    copyright: "版权",
    allRightsReserved: "保留所有权利。",
  },
  pages: {
    tagTitle: "标签",
    tagDesc: "包含此标签的全部文章",

    tagsTitle: "标签",
    tagsDesc: "文章中使用的所有标签。",

    categoriesTitle: "分类",
    categoriesDesc: "从工作里的技术问题，写到下班后的生活。",

    postsTitle: "文章",
    postsDesc: "这里是我写过的所有文章。",

    archivesTitle: "归档",
    archivesDesc: "所有文章的时间线归档。",

    searchTitle: "搜索",
    searchDesc: "搜索任意文章……",
  },
  a11y: {
    skipToContent: "跳到正文",
    skipTableOfContents: "跳过目录",
    openMenu: "打开菜单",
    closeMenu: "关闭菜单",
    toggleTheme: "切换深浅主题",
    searchPlaceholder: "搜索文章……",
    noResults: "没有找到结果",
    goToPreviousPage: "上一页",
    goToNextPage: "下一页",
  },
  notFound: {
    title: "404 Not Found",
    message: "页面不存在",
    goHome: "回到首页",
  },
} satisfies UIStrings;
