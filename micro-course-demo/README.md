# 动画微课 C 端 H5 Demo

这是一个无需构建、无需服务器接口的静态 H5 Demo，用于预览“动画微课”新增的二级导航与年级切换方案。

## 本地预览

可直接双击打开 `index.html`，也可以在当前目录启动静态服务：

```bash
python3 -m http.server 4173 --directory /Users/tal/Desktop/天天学/ttxue/micro-course-demo
```

然后打开 <http://127.0.0.1:4173/>。

## 可演示交互

- 切换顶部二级模块，观察 Banner 和剧集卡片内容变化。
- 切换一年级至六年级或全年级，查看对应内容。
- 使用 Banner 左右箭头和圆点切换焦点内容。
- 点击任意剧集卡片打开详情弹层，点击播放模拟播放态。
- 搜索、菜单和家长中心按钮会显示 Demo 反馈，不连接真实功能。

当前版本仅用于本地预览，尚未加入 `ttxue/demo-hub/index.html` 总导航入口。
