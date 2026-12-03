# 拾动 · 交互效果收藏

拾动是一个按表现形式整理的交互效果收藏与预览网站，用于查找灵感、对照动效和体验具体交互。内容涵盖网站首页、图表、数据与内容展示、状态反馈、动态图标，以及后台和可视化案例。

目前收录 **140 个案例、7 个一级分组、32 个二级分类**。案例包含本地交互实现、组件示例与原作媒体，分别标注来源和实现方式；内置案例下方都有简介及分项说明。

[在线体验](https://tuboshu2233-arch.github.io/xiaoli/) · [查看首页效果](https://tuboshu2233-arch.github.io/xiaoli/#category=%E9%A6%96%E9%A1%B5) · [GitHub 仓库](https://github.com/tuboshu2233-arch/xiaoli)

## 可以在这里做什么

- **分类浏览**：按两级目录查找效果，搜索支持案例名称、分类中英文和来源。
- **预览交互**：139 个案例通过独立页面嵌入预览，另有 1 个原作视频；具体支持的拖动、悬停、点击、滚动及键盘操作见各案例说明。
- **收藏参考**：标记喜欢、筛选喜欢的案例，也可按分类添加自己的链接收藏。
- **了解实现**：说明区按实际内容展示动效、交互、按键、参数和实现，并保留来源入口。

喜欢与手动添加的收藏保存在当前浏览器中，不自动跨设备同步。

网站外层保持简洁浅色，图表与数据类预览沿用统一深蓝配色；完整首页等案例保留各自的参考视觉风格。

## 内容目录

| 一级分组 | 二级分类 | 案例数 |
| --- | --- | ---: |
| 网站交互 | 首页、交互 | 19 |
| 图表 | 饼图、3D图表、折线图、柱状图、散点图、其他 | 25 |
| 数据展示 | 表格、数值显示、地图 | 9 |
| 内容展示 | 头像、徽标、日历、卡片、图片轮播、评论、描述列表、图片、列表 | 34 |
| 交互反馈 | 折叠面板、空状态、气泡卡片、抽屉、导航、加载、状态反馈、支付 | 35 |
| icon交互 | 点击切换、悬停 | 15 |
| 交互案例 | 后台、可视化 | 3 |

数量更新于 **2026-12-03**，以 [app.js](app.js) 中的 `seed` 数组为准。当前所有二级分类均有案例。

## 首页近期新增

首页现有 8 个案例，以下三个排在最前面：

| 案例 | 主要效果 |
| --- | --- |
| [弧形卡包 · 展开聚焦](https://tuboshu2233-arch.github.io/xiaoli/#category=%E9%A6%96%E9%A1%B5&example=portfolio-orbit-home) | 封面展开四张分类卡；悬停转正置顶，点击查看完整卡片。 |
| [Website · 纵深海报首页](https://tuboshu2233-arch.github.io/xiaoli/#category=%E9%A6%96%E9%A1%B5&example=portfolio-depth-home) | 拖动或滚轮浏览前后层海报，点击放大查看。 |
| [书页首页 · Design Stories](https://tuboshu2233-arch.github.io/xiaoli/#category=%E9%A6%96%E9%A1%B5&example=portfolio-book-home) | 拖动控制双面纸页弯曲与翻转，支持目录、页码和键盘浏览。 |

其余首页案例包括 Gallery Heading、Masked Heading、述职首页画廊、玻璃折射与 Nouver 时尚影像首页。

## 本地预览

在仓库根目录运行：

```sh
python3 -m http.server 4317 --bind 127.0.0.1
```

然后打开 [http://127.0.0.1:4317/](http://127.0.0.1:4317/)。macOS 也可以双击根目录的 `启动预览.command`；保持终端窗口打开，按 Control+C 停止服务。

现有静态产物可直接通过 HTTP 服务预览。修改 React、Three.js 等子案例源码时，按对应目录的 README 和 `package.json` 安装依赖、重新构建。

## 来源与素材

收录来源包括 React Bits、ThreeUI、Animata、LottieFiles、UI Ball、UseAnimations、Apache ECharts、Ant Design、DataV，以及 MotionSites / Uiverse 等。案例级作者、来源地址、实现类型和核验信息见 [sources.json](assets/cases/sources.json)，具体源码、依赖及许可证保留在对应案例目录。

易知微 EasyV 条目依据公开组件文档制作本地交互示例。视频参考的三个新增首页也是本地重建；相关照片复用项目已有的 AI 生成素材。PPT 图片、动图和其他参考媒体，以及部分 AI 图片的生成说明，分别保存在 `assets/ppt/`、对应案例目录和 `assets/generated/`。

各来源遵循各自许可：React Bits 按 MIT + Commons Clause 作为网站应用接入，独立注册源码缓存不随公开站点分发；Lottie 动画保留作者与 Lottie Simple License，其余组件、字体和素材的许可见各目录说明。

## 开发与维护

| 文件或目录 | 用途 |
| --- | --- |
| [app.js](app.js) | 案例清单、分类、导航、搜索与收藏逻辑 |
| [index.html](index.html)、[styles.css](styles.css) | 网站外层结构与公共样式 |
| [assets/case-explanations.js](assets/case-explanations.js) | 案例简介与标签分项说明 |
| [assets/cases/](assets/cases/) | 各案例的页面、源码、构建产物与来源文件 |
| [assets/cases/sources.json](assets/cases/sources.json) | 案例来源索引 |
| [components/react-bits/](components/react-bits/) | 部分 React / Three.js 案例的共享构建工程 |
| [verification/](verification/) | 素材核对、功能及几何检查记录 |

新增或调整案例时，同步维护 `seed`、来源索引和相关案例目录；结构化说明的生成与检查方法见[说明维护文档](verification/description-format/README.md)。修改现有预览资源后，也需更新引用处的缓存版本。

公开网站由本仓库 `main` 分支通过 GitHub Pages 发布。完成本地修改和检查后，提交并推送即可触发更新；站点自身无需部署后端服务。

历史实现、公式及多轮修改记录已移至[实现细节与历史改动](docs/implementation-notes.md)。验证范围与待完成项见 [design-qa.md](design-qa.md) 及各案例的检查文档；DOM 和投影几何检查不等同于浏览器视觉验收。
