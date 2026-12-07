# 视频审核内容质量驳回标签 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans (recommended) to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 为视频审核队列增加 P0–P3 内容质量多选驳回标签，并将选择结果同步到详情、列表和操作记录。

**Architecture:** 复用现有视频审核详情卡和内存数据模型，在 `videos` 条目中增加 `qualityTags`，在视频驳回表单中增加独立的分组多选区。视频审核和图文审核继续使用各自的表单及事件处理函数，避免质量标签进入图文审核。

**Tech Stack:** 原生 HTML5、CSS3、Vanilla JavaScript。

---

### Task 1: 增加内容质量标签数据和表单结构

**Files:**
- Modify: `审核平台-demo/index.html`
- Modify: `审核平台-demo/app.js`

- [ ] **Step 1: 在视频驳回表单中增加 P0–P3 多选区**

在 `rejectForm` 使用的详情区域增加 `quality-tag-section`，为每个标签提供 `input type="checkbox" name="qualityRejectTag"`；P3“自定义”旁增加 `qualityCustomReason` 输入框，默认隐藏。

- [ ] **Step 2: 定义视频质量标签常量**

在 `app.js` 增加按 P0–P3 分组的 `qualityRejectOptions`，标签值使用完整文本，顺序与需求一致。

- [ ] **Step 3: 为视频示例数据增加 `qualityTags`**

给每条视频数据增加 `qualityTags: []` 或已有质量标签，使旧数据可以正常渲染。

### Task 2: 实现质量标签选择和驳回处理

**Files:**
- Modify: `审核平台-demo/app.js`

- [ ] **Step 1: 渲染质量标签并绑定 P3 自定义输入**

在 `renderInsight(video)` 中生成质量标签复选框；当 P3 自定义被勾选时显示输入框，取消勾选时清空输入框并隐藏。

- [ ] **Step 2: 实现读取和格式化质量理由**

实现 `getSelectedQualityReasons()`，返回选中标签和自定义文本；实现 `formatQualityReasons()`，将理由格式化为 `P0 · 标签` 或 `P3 · 自定义：文本`。

- [ ] **Step 3: 更新视频驳回校验和数据写入**

在 `bindReviewActions(video)` 的视频驳回分支中读取质量理由；当通用理由和质量理由都为空时阻止提交；成功时更新 `video.qualityTags`、`video.reasons`、`video.reviewTags`，并把质量理由追加到日志说明。

- [ ] **Step 4: 更新通过逻辑和详情回显**

视频通过时清空 `qualityTags`；已驳回视频的详情中回显质量理由。图文审核函数 `bindImageTextReviewActions()` 不读取这些控件。

### Task 3: 补齐样式和回归验证

**Files:**
- Modify: `审核平台-demo/styles.css`

- [ ] **Step 1: 增加质量标签卡片样式**

增加分组标题、复选框标签、选中态和自定义输入样式，保证在现有右侧卡片宽度和移动端布局内可读。

- [ ] **Step 2: 检查脚本和 DOM**

运行 `node --check '审核平台-demo/app.js'`；检查 P0、P1、P2、P3 标签以及 `qualityRejectTag`、`qualityCustomReason` 均存在。

- [ ] **Step 3: 启动本地静态服务验证**

运行 `python3 -m http.server 4173`，打开 `/审核平台-demo/`，验证视频驳回多选、P3 自定义、驳回原因回显、操作记录写入，以及图文审核保持原流程。
