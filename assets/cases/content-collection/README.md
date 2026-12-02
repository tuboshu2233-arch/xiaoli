# Ant Design 官方内容展示组件

七类案例覆盖头像、徽标、日历、卡片、评论、描述列表、图片。采用 **Ant Design 4.24.16 官方原始示例**，不是自创的商业项目效果。选择此固定版本是为了保留官方 Comment 回复编辑器，和已保存的上游代码保持匹配。

- `upstream/*.md`：4.24.16 标签下完整上游 Markdown。
- `upstream/*.tsx`：从原文完整抽取的 TSX，SHA-256 在 `source-records.json`。
- `examples/*.tsx`：本地入口使用的示例，仅将图片 URL 改成本地路径，组件行为原样保留。
- Avatar 示例、Badge 示例、Card 页签和 Descriptions 尺寸切换没有逻辑改动。
- Calendar 是官方通知事项日历及其附带 CSS。
- Comment 保留官方一秒模拟提交，数据只在页面内存中，不做真实发送。原远程随机头像改为本地 Ant Design `UserOutlined` 图形。
- Image 的两张原始 SVG 图下载自官方文档所引用的 Alipay 资源域，保持原字节；图片组预览、缩放、旋转由 Ant Design 原组件提供。
- 中文标题、说明、重置与外层布局是收藏网站的接入包装。内部原始示例文字保留，ConfigProvider 提供中文组件文案。
- 2026-12-02：预览包装统一使用收藏站点原有深蓝渐变画布，控件使用 Ant Design 4.24.16 官方 `antd.dark.min.css`，再对字色、边线及卡片/日历/表单表面做深蓝主题覆盖。`../preview-theme.css` 提供共用颜色令牌，CSS 也保留独立打开时的同色回退。仅调整主题，官方上游源码和本地交互组件未改。

构建：`npm ci && npm run build`。React 18.3.1、Ant Design 4.24.16、Moment 2.31.0 均独立锁定并本地打包；加载时不需要 CDN 或 JSON fetch。根网站不需要改现有构建。

许可证：Ant Design MIT 原文见 `LICENSE-ANT-DESIGN.txt`。依赖的原始许可证汇总在 `THIRD-PARTY-LICENSES.txt`，构建产物的法律注释也随文件保留。

验证：七个示例均通过 JSDOM 31.0.1 功能烟雾检查（头像切换、徽标加数与红点、日历年度视图、卡片页签、评论模拟提交、描述密度、图片预览打开）；未代替真实浏览器视觉检查。检查记录见 `runtime-check.json`。全部页面引用的本地文件存在，生产依赖 `npm audit` 为 0 漏洞。
