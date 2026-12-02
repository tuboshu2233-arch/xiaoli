# 验证记录 · 2026-12-02

7 个官方源码及 Tour 本地图像的 SHA-256 与下载记录一致；本地 index.html、JS、CSS、Tour PNG 均 HTTP 200，PNG 文件头有效。生产 bundle 和构建脚本语法检查通过。

`npm run test:smoke` 在 jsdom 中执行实际生产 bundle，并点击／检查 DOM：

- Empty：自定义／默认开关可切换，官方 Empty 占位存在。
- Popover：点击触发后浮层与标题进入 DOM。
- Menu：点击折叠按钮切换到收起导航。
- Tabs：从 3 项添加至 4 项，再关闭当前项回到 3 项。
- Notification：通知正文、进度条实际渲染。
- Message：处理中消息约 2.5 秒后变为完成消息。
- Tour：首步出现本地封面，下一步从 Upload File 切换到 Save。

7 项全部通过，未捕获到运行时错误或警告。结果保存在 `smoke-results.json`。测试使用 ResizeObserver、视口和布局尺寸模拟，仅验证 DOM 渲染与状态切换，不代替真实浏览器视觉检查；没有调用浏览器、Playwright 或 CUA。

深蓝主题检查：7 项 smoke 增加真实组件／浮层背景颜色断言，Empty／Menu／Tabs 为 rgb(7, 26, 43)，Popover／Notification／Message 成功阶段／Tour 为 rgb(11, 34, 53)。包括独立静态 Message 根的主题继承。
