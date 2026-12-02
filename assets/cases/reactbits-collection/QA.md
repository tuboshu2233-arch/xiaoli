# 验证记录 · 2026-12-02

- `npm run build` 通过：20 个组件的完整 JSX/CSS 均逐字匹配官方 registry；原始 registry SHA256 与 source-manifest.json 匹配。
- 删除 CountUp 缓存后重建通过：从官方源重新获取、核验 SHA256、解包原文，与备份逐字一致。
- `npm run smoke` 通过：20 / 20 个真实 bundle DOM 用例。覆盖计数终值、数字更新、步骤完成、导航选中、卡片动作、卡片堆键盘切换、轮播索引、像素切图、点击火花生成、长按确认、分段选择、清单勾选、开关、任务结果、通知回调及各页重置。
- 所有挂载图片使用本地 SVG；测试未发生 fetch 请求。运行 HTML 不引用外部脚本、样式或字体。
- 不执行浏览器自动化。真实截图、布局、拖动手感、透视、光斑和 Canvas 像素未在真实浏览器复核。Web Animations、观察器和尺寸均使用桩。Canvas 测试只说明官方绘制路径被调用，不代表像素正确性。
- React Bits 完整自定义许可证与依赖许可证已保存。原始 registry/组件源码只在被忽略的 .cache 中；公开交付为网站应用 bundle。

详细逐项结果见 qa-results.json；免费目录全部 220 项的筛选理由见 inventory.json。
