# ThreeUI Community 简洁效果

4 个免费 Community 组件的本地应用预览，使用官方 source-code 注册包与 MIT 许可。只加载圆形图标、ModernToggle、Sable 邻近导航、文字滑移按钮。没有加入首页、Pro、复杂背景或 WebGL 变体。

`upstream/*.json` 保留完整注册源；`source-manifest.json` 记录逐文件 SHA-256。`runtime/src` 为原文提取，宿主仅加载选中的入口；共享字体声明从运行 CSS 中移除，按钮文字滑移的 Tailwind 源类预编译为本地 CSS。`style.css` 统一背景、面板、文字和强调色，不改动原始事件／弹簧／CSS 状态机。

构建：在本目录运行 `npm ci`，然后 `npm run build`。Three.js r128 是原源码的未启用变体静态依赖；当前四个预览均不创建 WebGL 上下文。原文和依赖许可随目录保留。
