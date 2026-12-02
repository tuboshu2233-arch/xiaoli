# 视频首页与案例说明更新 · 2026-12-02

final result: blocked

此状态仅指本轮浏览器视觉验收受阻，不覆盖此前已通过的其他案例。当前 IAB / Chrome 原生浏览器连接超时；最后一次 `cua.getState()` 也在 20 秒后超时。没有以替代浏览器自动化获取截图，没有把 DOM／数学检查当成真实渲染证据。

## 来源与范围

已读取用户截图及视频精确帧。视频 960 × 432、46.927 秒，密集抽取间隔 0.25 秒，零时间容差解码。分析证据仅放在本地临时目录；仓库只保存文件名、SHA-256、时间窗口和行为记录，见 `reference-analysis.json`。三项分别为封面卡展开四分类、前后海报横向穿梭及实体书翻页；原作者身份和原素材不作为公开页面内容。

本地新增交互在 catalog 中明确说明：卡包详情与键盘、海报拖动／滚轮／放大、书页拖动／目录／页码为可操作的本地实现。不是恢复原作者源码或完整交互规范。

## 已完成的检查

- 全站 140 个案例、32 个二级分类、7 个一级分组；首页原 5 项加 3 项。所有既有 source 记录逐条保持一致。
- 140 条说明各有一段简介和非空标签列表，479 个分项；Gallery Heading 的简介和分项文字与旧版一致。
- 说明事实核对：679 个数字、时长、API、版本和来源标识保留；不为自动演示或无独立动画的组件编造标签。
- 主应用 DOM 集成覆盖全部案例的路由、说明渲染、加粗标签、转义；新首页标签、iframe 路径、sandbox 和喜欢存储。
- 三个新案例的实际 DOM 事件及几何检查，具体见各案例说明和本目录的可重复脚本。
- JavaScript 语法、资源路径及本地 HTTP 检查。
- 短 iframe 检查发现卡包 640px 和书页 500px 的最低高度不适合现有 440px 预览，已调整为跟随真实可用区域。此结论为源码和尺寸模型检查，尚无浏览器截图。

## 未完成的视觉验收

尚未获取桌面及移动端实现截图，不能确认参考相似度、实际字形、纸页背面合成、卡片透视遮挡、原生 dialog、指针命中与触屏体验。浏览器恢复后需在 960 × 707、800 × 590、600 × 440 及 390 × 480 预览中检查初始／展开／拖动／关闭状态，对照来源帧，并修复实际发现的问题。

检查命令（需外部提供 jsdom，不加入生产依赖）：

```sh
node --check app.js
node verification/description-format/generate.mjs
node verification/description-format/verify.mjs
node verification/home-video-20261202/check.cjs
node assets/cases/portfolio-depth/smoke.cjs
node verification/home-video-20261202/book-smoke.cjs
node verification/home-video-20261202/book-layout.cjs
```

脚本输出均注明其检查范围，不代表浏览器视觉通过。
