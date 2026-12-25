# 企业结算单预览、短信确认与发票格式 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 将企业结算单确认改为完整 PDF 风格预览并增加短信校验，同时限制发票格式为 PDF 或 ORD。

**Architecture:** 复用创作者 Demo 现有企业结算单状态机、sheet 弹窗和事件委托；把运营平台 Demo 的结算单字段复制为创作者端 Mock 结构，独立渲染 PDF 风格内容。确认动作增加短信验证码 sheet，成功后再推进状态。

**Tech Stack:** 原生 JavaScript、HTML 模板字符串、现有 CSS、Node.js 语法检查。

---

### Task 1: 对齐结算单 Mock 数据

**Files:**
- Modify: `creator-platform-demo-1230/app.js`

- [ ] 为两个企业结算单补充结算单号、企业代码、主账号、合同字段、发起记录、作者金额明细、每日明细和附件信息。
- [ ] 使结算单总金额由作者明细合计计算，保持现有提示条金额一致。

### Task 2: 完整 PDF 风格结算单预览

**Files:**
- Modify: `creator-platform-demo-1230/app.js`
- Modify: `creator-platform-demo-1230/styles.css`

- [ ] 将企业详情 sheet 改为可滚动纸张预览，渲染运营平台 Demo 同结构的全部区块和金额表。
- [ ] 保留取消按钮；点击确认进入短信验证码 sheet，而不是直接确认。

### Task 3: 短信验证码与发票格式

**Files:**
- Modify: `creator-platform-demo-1230/app.js`

- [ ] 新增短信验证码 sheet、发送验证码状态和验证码校验；Demo 验证码固定为 `123456`。
- [ ] 验证通过后状态进入 `confirmed_pending_invoice` 并关闭弹窗。
- [ ] 发票校验允许 `.pdf` 或 `.ord`，拒绝其他扩展名和超过 20MB 的文件。

### Task 4: 验证与同步

**Files:**
- Verify: `creator-platform-demo-1230/app.js`
- Verify: `creator-platform-demo-1230/styles.css`

- [ ] 执行 `node --check creator-platform-demo-1230/app.js`。
- [ ] 执行 `git diff --check`。
- [ ] 将两个 Demo 文件同步到 `/Users/tal/Desktop/天天学/creator-platform-demo/`，并检查 SHA-256 一致。
