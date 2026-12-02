# Animata 简洁动效收藏

22 个离线案例，由官方完整 React TSX 直接构建。只在本目录增加文件。

- 官方仓库：https://github.com/codse/animata
- 固定版本：4.0.0，commit `0634d50a6ed464f7e4e41c2dc48e68858e5b115e`
- `sources/`：完整、未改写的官方组件、样式、依赖工具函数、对应文档和 Storybook 示例。
- `source-manifest.json`：74 份官方原始文件的固定 commit URL 与 SHA-256。
- `inventory.json`：官方 21 个 taxonomy 目录下全部 211 篇组件文档的审计；167 篇已发布，44 篇未发布，收录 22、排除 189。每项均写明理由。
- `catalog.json`：可并入站点的现有分类，不包含首页分类。
- `licenses/`：Animata MIT、运行依赖完整许可、第三方声明。
- `media-manifest.json`：官方示例图片的源 URL、本地路径、SHA-256。图像单独遵循 Unsplash 许可。

构建：在本目录运行 `npm ci && npm run build`。部署只需 index.html、app.bundle.js、app.bundle.css、app.bundle.js.LEGAL.txt、tailwind.css、style.css、media/、licenses/ 及上一级 preview-theme.css；运行时不用 CDN、不调用远程服务。打开 `index.html#hover-icons` 或 catalog 内任一 hash。构建开发依赖不用部署；node_modules 已忽略。

验证：`npm test` 使用任务指定的 `/tmp/content-example-check/node_modules/jsdom/lib/api.js`，对实际生产 bundle 运行 22 个挂载/交互/重置 smoke，并验证完整原源的 hash、本地图片路径和允许分类。结果见 smoke-results.json。该路径是当前机器的验证工具；换机器可将 import 改到已安装的 jsdom。

视觉仅替换为站点现有深蓝背景、面板与蓝青令牌；保留官方组件的层次、动画参数、事件和状态逻辑。主题变化集中在 input.css/style.css，构建时仅替换源码中的远程图片地址与 Status/Duolingo 固定中文文案，原始 TSX 副本保持不变。main.jsx 通过公开 API 组装或驱动示例：标签选中、数值目标、日期数据、进度、快捷菜单回调。翻面、评论与按钮悬停增加点击/键盘的等效视觉入口，图标聚焦转交原组件鼠标事件。每项的具体改动写在 catalog.note。

官网旧路径 icon、tabs、progress 与当前仓库分类有差异；用户指定的 icon/hover-interaction 页面仍列为来源，实际组件取固定 commit 的 button/hover-interaction.tsx。FAQ accordion 和 Image Carousel 官方文档为 published:false，未收录；未发现独立、已发布的 copy button、tooltip、stepper，不把其他动作冒称为这些组件。

浏览器 CUA 当前不可连接，本次未做浏览器视觉验收；JSDOM 只验证真实 DOM 状态、事件、结构与本地资源，不代表已验证 CSS 动画的逐帧观感或移动端外观。
