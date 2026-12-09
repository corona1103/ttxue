# 创作者分成与激励管理 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** 在 1230 Demo 中把分成规则和激励任务做成可筛选、可维护、可查看金额趋势的双 Tab 页面。

**Architecture:** 继续沿用 `product-ops-demo-1230/app.js` 的内存 mock 数据、统一事件委托和弹窗渲染模式；页面渲染函数只负责根据 `state.filters` 产出 HTML，创建/编辑/状态变更通过表单提交与 `render()` 更新页面。样式集中补充到 1230 版本 `styles.css`，不改原始 Demo。

**Tech Stack:** 原生 JavaScript、HTML 字符串模板、CSS、现有 `downloadCsv` / `confirmAction` / `toast` 工具。

---

### Task 1: 扩展规则、任务和页面状态数据

**Files:**
- Modify: `product-ops-demo-1230/app.js:54-76, 247-255`

- [ ] 给规则补充起止日期、可筛选状态字段；给任务补充绝对任务 ID、进度数值和更多状态。
- [ ] 在 `defaultFilters("creator-incentives")` 中加入 Tab、规则筛选、任务筛选、排序和趋势粒度默认值。
- [ ] 运行 `node --check product-ops-demo-1230/app.js`，确认数据结构改动没有语法错误。

### Task 2: 重写分成与激励页面主体

**Files:**
- Modify: `product-ops-demo-1230/app.js:710-716`

- [ ] 保留概览指标，删除退款卡片和两个指标说明文字。
- [ ] 将第三张指标卡替换为日/周/月激励金额趋势图，支持全部、分成、任务图例。
- [ ] 删除结算拆分示例模块，加入双 Tab、规则筛选器和任务筛选器。
- [ ] 为规则、任务表格补充排序按钮、状态标签、绝对 ID 和操作入口。

### Task 3: 增加规则与任务弹窗及操作事件

**Files:**
- Modify: `product-ops-demo-1230/app.js:820-1090`

- [ ] 增加规则新增/编辑弹窗和任务新增/编辑弹窗，表单提交后更新对应 mock 行。
- [ ] 增加任务详情弹窗、暂停/启动确认、终结确认。
- [ ] 在 `handleClick` 中接入 Tab 切换、弹窗、排序和状态动作。
- [ ] 在 `handleSubmit` 中接入两类表单校验与保存。

### Task 4: 补充页面样式并验证

**Files:**
- Modify: `product-ops-demo-1230/styles.css`

- [ ] 增加趋势图、Tab、筛选工具栏、排序按钮和表单布局样式，并兼容窄屏。
- [ ] 运行 `node --check product-ops-demo-1230/app.js`。
- [ ] 运行 `git diff --check -- product-ops-demo-1230/app.js product-ops-demo-1230/styles.css`。
- [ ] 检查 `git status`，确认只涉及 1230 版本页面、样式及设计文档，不修改原始 Demo。
