# Ant Design 官方反馈与导航示例

本目录收录 Ant Design 6.7.2 仓库中的 7 个官方演示，补充空状态、气泡卡片、导航、状态反馈和网站交互。它们是开源组件原始示例，不是自制商业案例；每项来源见 `source-manifest.json` 和 `catalog.json`。

`source-manifest.json` 保存固定版本的官方源码链接、SHA-256 和原图来源，`sources/*.tsx` 保持原文。外层只增加中文标题、操作提示、重置按钮、中文 locale 和容器适配；组件内部动作保留官方实现。Tour 唯一的远程封面图在构建时改写为本地媒体路径，原始源码不改动。无需运行时 CDN 或 fetch JSON，兼容收藏站的脚本沙盒 iframe。

- Empty：全局空状态切换，多个空组件共用占位。
- Popover：悬停／聚焦／点击三种触发。
- Menu：侧边菜单展开、收起和子菜单浮层。
- Tabs：卡片标签增删与相邻选择。
- Notification：倒计时进度条和悬停暂停对照。
- Message：异步处理中、成功、信息消息顺序接续。
- Tour：步骤遮罩聚光与多处定位。

构建：在本目录执行 `npm ci` 和 `npm run build`。生产包为 `app.bundle.js` / `app.bundle.css`，页面通过 hash 选择示例，例如 `index.html#tour`。

组件许可为 MIT；官方完整许可及本地打包依赖通知见 `licenses/`。本目录只使用公开的官方演示数据和图像，没有用户个人信息。

验证：`npm run test:smoke` 使用 jsdom 执行真实生产 bundle，覆盖 7 个组件的打开、切换、增删、通知倒计时与引导下一步；结果及验证边界见 `QA.md`。

2026-12-02 预览样式统一为原深蓝渐变，使用共享 `../preview-theme.css` 令牌。Ant Design 的 darkAlgorithm 及容器／浮层／菜单／标签／引导 token 统一为深蓝系；官方静态 Message 后续阶段通过 holderRender 继承相同主题。组件源文件、示例交互与数据均未改动。
