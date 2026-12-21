# 企业账号分成收益与电子结算单 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 在创作者 Demo 中为企业账号增加企业总收益切换和电子结算单确认、发票上传、付款完成流程，同时保持其他账号流程不变。

**Architecture:** 在现有 `state` 中增加企业收益模式和结算单 Mock 数组；沿用模板字符串渲染、`openSheet` 弹窗和事件委托。收益卡片通过企业条件分支渲染，个人收益路径保持原实现。

**Tech Stack:** 原生 JavaScript、HTML 模板字符串、现有 CSS、Node.js 语法检查。

---

### Task 1: 增加企业结算单状态和 Demo 快捷状态

**Files:**
- Modify: `creator-platform-demo-1230/app.js`

- [ ] 增加 `earningsMode`、`enterpriseSettlements` 和多条企业结算单 Mock 数据。
- [ ] 企业账号 Demo 登录默认切换到 `enterpriseTotal`；个人账号 Demo 登录重置为 `current`。
- [ ] 增加仅企业账号可见的“模拟结算完成付款”操作，处理已上传发票的结算单。

### Task 2: 改造收益卡片和待办提示条

**Files:**
- Modify: `creator-platform-demo-1230/app.js`
- Modify: `creator-platform-demo-1230/styles.css`

- [ ] 保留现有个人/当前账号卡片；企业账号增加切换按钮。
- [ ] 企业总收益隐藏预估税后并渲染单条/多条提示条。
- [ ] 为提示条、折叠列表、状态按钮增加样式。

### Task 3: 实现结算确认、二次确认和 PDF 发票上传

**Files:**
- Modify: `creator-platform-demo-1230/app.js`
- Modify: `creator-platform-demo-1230/styles.css`

- [ ] 注册结算单详情、金额二次确认和 PDF 上传三个 sheet。
- [ ] 按结算单状态路由“去确认”“上传发票”和完成付款。
- [ ] 只接受 `.pdf` 且不超过 20MB 的发票文件，上传成功后进入平台审核中。

### Task 4: 验证并同步本地 Demo

**Files:**
- Verify: `creator-platform-demo-1230/app.js`
- Verify: `creator-platform-demo-1230/styles.css`

- [ ] 执行 `node --check creator-platform-demo-1230/app.js`。
- [ ] 执行 `git diff --check`，确认不包含 `contest`、`product-ops-demo-1230` 及其他已有未提交文件。
- [ ] 确认本地 `/Users/tal/Desktop/天天学/creator-platform-demo` 与仓库 Demo 文件保持一致。
