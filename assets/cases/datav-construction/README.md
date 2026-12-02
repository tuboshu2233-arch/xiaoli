# DataV 施工养护综合数据

原始来源：[DataV-Team 官方文档示例](https://github.com/DataV-Team/datav.jiaminghi.com/tree/master/demo/construction-data)。源码原文保存在 upstream，SHA-256 见 source-records.json，MIT 许可证见 LICENSE。

使用 DataV 2.10.0 / Vue 2.7.16 打包官方旧版整页示例，保持官方组件和样本数据；并非实际业务的在线经营数据。仅 entry.js 对全屏容器做 iframe 等比适配，设计画布固定 1920×1080。产物为传统 IIFE 和本地 CSS，适用于本站隔离预览，不依赖运行时 CDN。

构建：`npm ci --ignore-scripts` 后 `npm run build`。该目录用于保留官方历史动效示例，依赖版本由锁文件固定。
