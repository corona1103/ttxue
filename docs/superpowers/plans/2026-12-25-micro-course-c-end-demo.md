# 动画微课 C 端 H5 Demo Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 实现一个可本地打开、具备二级导航与年级切换交互的动画微课 C 端静态 H5 Demo。

**Architecture:** 创建独立的 `micro-course-demo` 静态目录，`index.html` 负责结构，`styles.css` 负责横屏沉浸式视觉和响应式布局，`app.js` 使用本地 Mock 数据和内存状态驱动渲染、切换、详情弹层及 Toast。预览阶段不改 `demo-hub/index.html`，确认后再单独补导航入口。

**Tech Stack:** 原生 HTML、CSS、JavaScript；不使用构建工具、第三方库或服务器接口。

---

### Task 1: 创建静态 H5 页面骨架

**Files:**
- Create: `ttxue/micro-course-demo/index.html`
- Create: `ttxue/micro-course-demo/README.md`

- [ ] **Step 1: 创建语义化页面结构**

在 `index.html` 中创建 `app-shell`、主导航、二级导航容器、年级选择器、内容区、播放详情弹层和 Toast 容器，并通过 `defer` 加载 `app.js`：

```html
<main id="app-shell" class="app-shell">
  <header id="topbar" class="topbar"></header>
  <nav id="subnav" class="subnav" aria-label="动画微课分类"></nav>
  <section id="content" class="content"></section>
</main>
<div id="modal-root"></div>
<div id="toast-root" aria-live="polite"></div>
<script defer src="app.js"></script>
```

- [ ] **Step 2: 写本地预览说明**

在 `README.md` 中写明无需构建即可通过浏览器打开 `index.html`，推荐命令为 `python3 -m http.server 4173 --directory /Users/tal/Desktop/天天学/ttxue/micro-course-demo`，并列出可演示的导航、年级、Banner、卡片和播放交互。

### Task 2: 实现本地 Mock 数据与页面渲染

**Files:**
- Create: `ttxue/micro-course-demo/app.js`

- [ ] **Step 1: 定义模块、年级和剧集数据**

在 `app.js` 中创建至少 9 个二级模块、6 个年级及全年级选项；每个模块至少提供 2 个年级数据，每个年级数据包含 `hero` 和至少 6 个 `episodes`，字段包括 `title`、`tag`、`badge`、`stats`、`cover` 和 `description`。

- [ ] **Step 2: 定义内存状态和安全转义**

实现 `state = { activeCategory: 'hot', activeGrade: '三年级', heroIndex: 0, selectedEpisode: null, playingEpisodeId: null }`，并实现 `esc(value)`，所有 Mock 文本进入模板前先转义。

- [ ] **Step 3: 实现主导航、二级导航和年级选择器渲染**

实现 `renderTopbar()`、`renderSubnav()`、`renderGradeSelect()`，当前导航使用 `aria-current` 和 active 样式；主导航中的搜索、菜单和家长中心按钮调用 `showToast()`，提示“Demo 暂未接入真实功能”。

- [ ] **Step 4: 实现焦点 Banner 和剧集卡片渲染**

实现 `renderContent()`，按当前模块和年级取数据，渲染焦点 Banner、左右箭头、圆点指示器和剧集网格；当全年级无独立数据时回退到三年级数据并显示当前筛选标签。

### Task 3: 实现交互状态、详情弹层和模拟播放

**Files:**
- Modify: `ttxue/micro-course-demo/app.js`

- [ ] **Step 1: 使用事件委托绑定导航和年级切换**

在 `document.addEventListener('click', handleClick)` 中处理 `[data-category]`、`[data-grade]`、`[data-hero-prev]`、`[data-hero-next]`、`[data-hero-index]`、`[data-episode-id]`、`[data-close-modal]` 和 `[data-play-id]`；每次状态更新后只调用对应渲染函数或 `render()`。

- [ ] **Step 2: 实现详情弹层**

实现 `openEpisode(id)`、`closeModal()` 和 `renderModal()`；弹层展示封面、标题、模块、年级、描述、数据和播放按钮，点击遮罩或关闭按钮可关闭，按 Escape 也可关闭。

- [ ] **Step 3: 实现模拟播放态和 Toast**

点击播放后将 `state.playingEpisodeId` 设为当前剧集，按钮变为“正在播放”，卡片增加播放态；实现 `showToast(message)`，用于菜单、搜索、家长中心和模拟播放反馈。

### Task 4: 实现参考截图风格与响应式布局

**Files:**
- Create: `ttxue/micro-course-demo/styles.css`

- [ ] **Step 1: 建立深色视觉变量和全局布局**

定义深色背景、荧光绿、青色、暖黄色、玻璃描边和圆角变量；实现 1440px 以上宽屏的顶部主导航、二级导航、焦点大卡和卡片网格布局。

- [ ] **Step 2: 实现卡片、角标、Banner 和弹层样式**

为 `hero-card`、`episode-card`、`badge`、`subnav-item`、`grade-select`、`modal`、`toast` 和播放态增加完整样式、hover/focus 状态和轻量过渡动画；封面使用 CSS 渐变与内嵌色块，保证离线打开不依赖远程图片。

- [ ] **Step 3: 增加窄屏适配**

在 1100px、760px 和 520px 断点下分别收缩导航间距、将内容网格改为 2 列/1 列、让年级选择器移到独立行，并保证弹层内容可滚动。

### Task 5: 静态检查与本地预览验收

**Files:**
- Verify: `ttxue/micro-course-demo/index.html`
- Verify: `ttxue/micro-course-demo/styles.css`
- Verify: `ttxue/micro-course-demo/app.js`
- Verify: `ttxue/micro-course-demo/README.md`

- [ ] **Step 1: 运行 JavaScript 语法检查**

Run: `node --check /Users/tal/Desktop/天天学/ttxue/micro-course-demo/app.js`

Expected: exit code 0。

- [ ] **Step 2: 检查 HTML/CSS/JS 差异空白**

Run: `git diff --check -- micro-course-demo`

Expected: 无输出且 exit code 0。

- [ ] **Step 3: 启动本地静态服务**

Run: `python3 -m http.server 4173 --directory /Users/tal/Desktop/天天学/ttxue/micro-course-demo`

Expected: 服务监听 `http://127.0.0.1:4173/`，只提供 Demo 目录文件。

- [ ] **Step 4: 浏览器回归交互**

打开 `http://127.0.0.1:4173/`，依次验证：默认热门/三年级首屏、切换至少两个二级模块、切换一年级和六年级、Banner 前后切换、打开并关闭剧集弹层、点击播放、点击搜索/菜单/家长中心反馈；确认无控制台报错。

- [ ] **Step 5: 确认预览阶段未改总导航**

Run: `git diff -- demo-hub/index.html`

Expected: 无输出；只有在用户确认预览后，才新增总导航入口。
