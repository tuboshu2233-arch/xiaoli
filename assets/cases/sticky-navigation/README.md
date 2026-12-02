# 吸顶悬浮 / 吸底悬浮

两个同系列的本地网站交互示例，入口为 `index.html?position=top` 和 `index.html?position=bottom`。

这是本站制作的 CSS / JavaScript 案例，视觉参考本站 React Bits Card Nav；不声称为 React Bits 官方吸顶或吸底组件。采用与参考相同的 `#101014` 画布、`rgba(38,35,46,.72)` 面板、18px 圆角、60px 导航高度、20px 背景模糊和白色渐变 CTA。

- 吸顶：以预览的独立滚动区为 scrollport，导航使用 `position:sticky; top:16px`。滚过原始位置后导航轻微收拢并加重悬浮阴影，回到开头恢复。
- 吸底：导航在当前 iframe 视口内使用 `position:fixed`，初屏即可见，滚动时保持底部悬浮；内容尾部留出 156px / 移动端 170px 空间，避免遮住最后内容。菜单向上展开。
- 两页共享 Menu、页内定位、Get started 本地对话框、阅读进度和回到开头操作。支持键盘 Escape 关闭菜单、点击外部关闭、焦点样式和减少动态效果。
- 无远程资源、运行时依赖或构建步骤。画面中的图形由 CSS 绘制。

`node --check demo.js` 通过。`smoke.mjs` 使用既有临时 JSDOM 环境验证两种模式的 CSS 定位、滚动状态、进度、菜单开合、Escape、外部关闭、页内定位、对话框与重置操作。JSDOM 需要替代滚动几何与原生对话框方法，此检查不代表浏览器布局／视觉验收。

重跑检查：环境中安装 `jsdom@31.0.1` 后运行 `node smoke.mjs`；也可设置 `JSDOM_MODULE` 指向已有 jsdom 模块入口，避免在静态案例目录安装依赖。
