# 拾动 · 交互案例收藏

使用 HTML、CSS、JavaScript 构建的交互案例收藏网站；现有打包产物可直接预览，React / Three.js 组件的构建命令见对应组件目录。项目已通过 GitHub Pages 公开发布。

## 在线访问

- 公网网站：https://tuboshu2233-arch.github.io/xiaoli/
- GitHub 仓库：https://github.com/tuboshu2233-arch/xiaoli

公网版本由仓库 `main` 分支发布，无需启动本地服务即可访问和分享。

## 本地预览

在本目录运行 `python3 -m http.server 4317 --bind 127.0.0.1`，打开 http://127.0.0.1:4317/ 。也可以双击「启动预览.command」。

## 当前内容

左侧按表现形式使用两级导航，一级可展开 / 收起，二级显示中英文名称与案例数量：

- 图表：饼图、3D图表、折线图、柱状图、散点图、其他。
- 数据展示：表格、数值显示、地图。
- 内容展示：头像、徽标、日历、卡片、图片轮播、评论、描述列表、图片、列表。
- 交互反馈：折叠面板、空状态、气泡卡片、抽屉、导航、加载、状态反馈、支付，均为二级分类。
- 网站交互：首页、交互（顺序固定）。
- icon交互：点击切换、悬停；直接使用二级分类，已去掉「单icon」中间层。

无案例的二级分类仍可选择并显示空状态。当前案例所在的一级分组默认展开；搜索支持一级分组名、二级分类的中英文名称。收藏表单按一级分类分组展示选项，原有案例 ID、收藏与链接继续沿用。

当前内置 140 个案例，包含首页交互、图表、图片轮播、列表、图标、加载及支付状态反馈等，具体列表与分类以 `app.js` 的 `seed` 数组为准。

当前组件案例以「本地效果」形式接入；四个 PPT 轮播的当前实现共用 `assets/cases/ppt-local/demo.js` 和 `style.css`，其余多数独立案例结构如下：`assets/cases/<id>/` 下的独立页面，包含 `index.html`、`src/style.css`、`src/demo.js`，通过 iframe 隔离样式。四个 PPT 轮播已重建为可操作的本地组件，`assets/ppt/image23.webp` 至 `image26.webp` 仅供右上角原始动图对照；其他原始 GIF、视频与静态封面保留作为素材参考。

案例预览配色以双层旋转轮播饼图为基准：底色 `#031020`、面板 `#071a2b`、描边 `#16344a`、主文字 `#e2edf4`、次文字 `#90a7bb`、强调色 `#14a9ff`；分类色为成对渐变：暖橙 `#bd4c00 → #ffb521`、青 `#12bdc9 → #23efed`、蓝 `#2750d9 → #3b70ff`、冰蓝 `#7bcdf5 → #bcecff`。站点外壳保持浅色；图表与数据类预览使用上述配色，完整页面及指定视觉参考的交互案例保留各自风格。

双层旋转轮播饼图从用户交付压缩包直接提取，保留原有轮播、暂停与图例切换；各复刻案例保留原作的结构与节奏，数据均为示例数据。附件 README 中的开发建议仅作为素材说明，未当作网站改动指令执行。

搜索（含英文分类名）、喜欢、添加链接收藏仍可使用。收藏表单按一级分组选择具体表现形式。浏览器原有两级分类收藏在读取时迁移，原收藏 ID 与喜欢记录保留；旧案例地址按案例 ID 自动定位新分类。

## 素材与来源

项目中的内容分为原作媒体、本地交互复现、开源组件、用户提供参考和 AI 生成素材。案例页会尽量标明来源与实现类型；引用或复现仅用于交互研究与效果展示，不表示原作者参与或认可本项目。

### 用户提供与本地素材

- PPT 原文件中提取的图片和动图保存在 `assets/ppt/`，页码及文件对应关系见 `assets/ppt/manifest.json`；公开仓库不记录用户电脑上的原始文件绝对路径。
- 用户提供的截图、录屏、GIF、视频和开发交付压缩包用于视觉或交互参考；可公开留存的参考文件放在对应 `assets/cases/<id>/` 目录中。
- 双层旋转轮播饼图来自用户交付包；立体面积图、立体柱状图及两种 3D 饼图根据用户截图或录屏制作本地交互原型。
- Gregory Muryn-Mukha 的两段原始 MOV 仅以 passthrough 方式重新封装为 MP4，保留原始画面和原文件。
- PPT 轮播使用的高清替代图片由 AI 生成，原始 PNG、WebP 和生成说明保存在 `assets/generated/carousel-hd/`。
- 「时尚影像首页 · Nouver」依据用户提供的首页录屏复现，原视频留存为 `assets/cases/nouver-home/reference.mp4`；影像带使用的 6 张暗调时尚摄影由 AI 生成，压缩后的素材随案例保存在 `images/`。

### 组件与动效来源

- [React Bits](https://reactbits.dev/)：Animated List、Card Nav、Depth Carousel、Scroll Stack、Masked Heading。
- [ThreeUI](https://threeui.com/)：Gallery Heading / Matte Rise 环绕画廊效果。
- [UI Ball · LDRS](https://uiball.com/ldrs/)：44 种加载动画组件。
- [UseAnimations](https://useanimations.com/)：点击切换和悬停 Lottie 图标合集。
- [花瓣参考动图](https://huaban.com/pins/5594860161)：环形聚合支付结果动效参考。
- 本地 3D、视频遮罩及组件构建使用 React、Three.js、GSAP、Lottie Web 等依赖；具体版本以各目录的 `package.json` 和锁文件为准，第三方许可证随相关案例保留。

### 原作案例与视觉参考

- [Analythical / Stephen Tracy · PowerPoint 饼图动画](https://analythical.com/blog/how-to-animate-pie-charts-in-powerpoint)
- [表格密度 / Markiyan Vaskiv、Ralabs Design](https://dribbble.com/shots/11523666-Xchange-Table-Density-for-Crypto-Platform)
- [表格固定列与批量操作 / Gregory Muryn-Mukha](https://dribbble.com/shots/3779204-Basic-UX-tricks-for-big-data-tables-Part-2)
- [表格详情侧栏 / Gregory Muryn-Mukha](https://dribbble.com/shots/3804579-Basic-UX-tricks-for-big-data-tables-Part-3)
- [左滑编辑 / Michal Langmajer](https://dribbble.com/shots/1445747-Swipe-to-edit-GIF)
- [统计侧栏 / Hoang Nguyen](https://dribbble.com/shots/4783850-Statistics-Side-Bar)
- [3D 饼图 / Miraz Ul Kabir](https://dribbble.com/shots/25416075-3d-Pie-Chart-Animation-in-Figma)

完整的案例级作者、原作地址、素材地址、校验日期和实现说明维护在 `assets/cases/sources.json`。个别案例的补充图片来源、源码校验值和许可信息位于对应目录的 README、`image-sources.json`、`support-sources.json`、LICENSE 或锁文件中；该清单会随新增案例持续补充。

## 维护

案例清单及元数据维护在 `app.js` 的 `seed` 数组中；二级分类说明配置为 `taxonomy`，一级分组及顺序配置为 `navigationGroups`。站点公共样式在 `styles.css`，页面结构和收藏表单在 `index.html`。各交互案例通常位于 `assets/cases/<id>/`，需要构建的案例请同时保留源码、构建产物、依赖锁文件及第三方许可证。

案例说明由 `assets/case-explanations.js` 提供结构化简介与分项，加载顺序在 `app.js` 之前。新增或修改案例说明后，运行 `verification/description-format/README.md` 中的生成和检查命令；未知的手动收藏仍使用用户填写的说明。原始 note 和来源信息保留，以便核对。

项目已部署至 GitHub Pages，公网地址为 https://tuboshu2233-arch.github.io/xiaoli/ 。本地修改完成并验证后，提交并推送到 GitHub 仓库的 `main` 分支，GitHub Pages 会自动更新；发布可能需要等待几分钟，必要时可通过更改查询参数或强制刷新绕过浏览器缓存。

GitHub 仓库保存着已推送版本，因此本地工作目录意外丢失不会导致当前公网网站立即消失；但未提交、未推送的修改无法恢复。建议每次新增或调整案例后及时提交并推送。浏览器中的“喜欢”和手动收藏数据保存在当前设备的本地存储中，不会自动同步到 GitHub，也不会在不同浏览器或设备间共享。


## 立体面积图交互原型

`assets/cases/perspective-area/` 为用户参考截图的可运行复现，归在「图表 → 3D图表」，独立打开 `index.html` 即可查看。原生 SVG 绘制带透视的面积曲面，不依赖外部 CDN。支持悬停与键盘读数、点击锁定、图例开关（至少保留一组）、拖动视角与重置、两组示例数据平滑更新及自动巡览。数字为示例数据；来源标记为「交互原型」。

立体柱状图位于 `assets/cases/perspective-bars/`，归在「图表 → 3D图表」，复用面积图的透视网格和交互控制，单独绘制双系列透明柱体。

立体柱状图的两组柱体均位于同一深度，底部对齐同一条水平线；透视投影加入基线校正，拖动视角后横轴仍保持水平。面积图的前后层次保持原样。

两种立体图表的悬浮选区均为半透明六面选区体，宽度覆盖当前日期区间，深度覆盖整个绘图区。提示框与区域选中、键盘及自动巡览共用同一日期索引；悬浮判定按日期区域计算，避免邻近高柱干扰。

柱状图整组柱体放置在绘图区纵深中央，前后留白相等。水平基线校正、悬浮命中和标记位置均按新的柱体深度计算。

## 玻璃折射首页

`assets/cases/glass-home/` 归入「网站交互 → 首页」。用户视频中的旋转玻璃、黑底大字与整体版式作为视觉参考；中心文字改为 Website / Home / Style。Three.js 0.187.0 本地打包，无外部 CDN 或接口依赖。可拖动、跟随鼠标、双击复位、暂停 / 恢复，并用箭头、圆点、导航或左右方向键切换标题。原视频为 `reference.mp4`，源代码在 `src/`，构建文件为 `app.bundle.js`，第三方许可证随目录保留。

玻璃折射改用 `src/glass-optics.js` 计算圆角体的出射位置与文字平面交点，折射率为 1.43，直接采样完整文字纹理。为保证首页文案可读，限制过大位移并平滑处理临界角，不展示多次内反射产生的文字副本；属于参考视频的艺术化复现。

## 时尚影像首页 · Nouver

`assets/cases/nouver-home/` 归入「网站交互 → 首页」。按用户提供的 Nouver 首页录屏复现：dot-grid 近黑底、圆角深色导航条、衬线大标题，中部一条向两侧逐渐放大的环形影像带，下方提示框自动打字，底部品牌字标无缝滚动。

标题中的关键词按 2.4 秒一轮以乱码加模糊的故障效果切换。影像带由 18 张卡片组成，位置按 `x = ±47 * (|u| + 1.45|u|^3.4) / 2.45` 分布，横向缩放 `1 + 4.4|u|^3`、纵向缩放 `1 + 9.4|u|^3.1`，整体持续向右缓慢流动；竖屏下减为 10 张并放大单张、降低纵向缩放，避免堆叠压住文案；卡片用 `background-image` 渲染，避免大比例缩放时图片丢失。提示框按 4 条提示句循环逐字打字，聚焦输入框时暂停。页面以 `--u = min(1vw, 1.35vh)` 为统一缩放单位，竖屏（`max-aspect-ratio: 1/1`）与窄屏单独重排，并遵循 `prefers-reduced-motion`。

影像素材为 AI 生成的暗调时尚摄影，字体为 Instrument Serif（SIL OFL 1.1，`fonts/OFL.txt`），均随案例本地保存，不依赖外部 CDN。

## Masked Heading 视频遮罩标题

`assets/cases/masked-heading/` 归入「网站交互 → 首页」。使用 React Bits 的 JS-CSS 官方源码和用户指定的配置，独立安装 GSAP / React 依赖，打包后通过现有静态服务预览。官方示例视频与从视频提取的封面保存在案例目录，可直接替换；组件源码保持 registry 原文。支持缩放入场、视频填充、34px 视差、180px 聚光灯、描边、重播与视频暂停。构建：`npm --prefix assets/cases/masked-heading ci` 后运行 `npm --prefix assets/cases/masked-heading run build`。具体来源、许可证、验证记录见案例目录。

## Gallery Heading 环绕画廊标题

`assets/cases/gallery-heading/` 归入「网站交互 → 首页」。采用 ThreeUI 用户指定的 Matte Rise / rising-diagonal 原版 Canvas 2D 源码，三个注册文件按所给 SHA-256 核验、原样保留，并在每次构建前复核。中心文案改为 Website / Home Style，保留 400 字重、1.15 标题倍率、哑光噪点卡片与弹簧旋转。接入层使用原版消息通道转发悬停，另支持键盘启停。原始 JSON、依赖锁文件、许可证、构建脚本和验证说明均保存在案例目录。

## PPT 轮播原作恢复 · 2026-11-13

重新核验原 PPTX 第 24–26 页后，将主次层级、按钮轮播、叠加轮播与移动 Banner 四个案例恢复为原始动态 WebP，保留原作的图片、完整画面、时间轴、位移、缩放及遮挡关系。此前的渐变和通用照片轮播不再作为这些案例的预览。现有案例 ID、收藏、分类与直接访问地址保留；旧的独立页面地址显示原始动图播放器。图中的按钮点击是录制内容，界面明确标为原始动图；站点和独立播放器提供暂停 / 播放。

原素材逐字节与 PPTX 内嵌文件一致，哈希及页码记录见 `verification/ppt-carousel-reference/original-assets.json`。两个新增 React Bits 轮播案例保留原有交互。对照见同目录 `source-browser-comparison.jpg` 和 `focused-comparison.jpg`。

## PPT 轮播改为本地交互 · 2026-11-13

用户确认以 PPT 内动图为参考后，四个案例均改成可操作的 HTML/CSS/JS 组件：主次卡片连续平移、缩放和换层；餐厅按钮轮播；整幅覆盖切换；移动 Banner 自动轮播。移动案例按用户最新要求仅展示 Banner，移除其他首页内容。原始动图作为对照入口保留，不作为默认效果。所有案例 ID、收藏与分类保留，两个 React Bits 案例不受影响。当前入口和说明见 `assets/cases/ppt-local/README.md`。

## 高清图片重新生成 · 2026-11-13

四个 PPT 本地轮播改用内置 image_gen 重新生成的 11 张清晰素材：3 张山景、5 张餐厅、3 张无文字 Banner 背景。素材和完整提示词保存在 `assets/generated/carousel-hd/`，生成原 PNG 保存在该目录 `source/`，浏览器使用相同尺寸的 WebP。Banner 文案、餐厅轮播底部文字改为 HTML，按钮使用矢量图标。交互、布局和原动图对照入口保留；图片来源标注为 AI 生成。

## 加载与支付反馈 · 2026-11-13

「交互反馈 → 加载」接入官方 LDRS 1.1.9 的 44 种加载动画；支持搜索、暂停、大小、颜色和速度调整，源码与许可来自官方 npm 包，本地打包。

「交互反馈 → 支付」包含两组动效：环形聚合与弹跳粒子。每组成功／失败并列同页，可单独重播、一起重播、循环及调速。按照用户最终要求，成功为绿色，失败统一为 `#ee6269`，弹跳粒子的颜色也跟随结果。两个原始 GIF 保存在各案例 `reference/` 下，可在页面展开查看。

icon交互已扁平为「点击切换」「悬停」两个二级分类；菜单联动卡片（CardNav）移到「交互反馈 → 折叠面板」。案例 ID、喜欢记录与旧联动卡片链接保持可用。

## 3D 环形图交互 · 2026-11-13

「图表 → 3D图表」中的原立体环形图已停止自转，改为手动拖拽、悬停读数和点击聚焦。新增「3D 环形图 · 点击增高」：所有扇区默认等高，点击时保持底面不动、仅增高所选扇区，并固定数据小弹窗；切换时旧项回落。两者均支持图例点击选择增高、Esc 取消和重置；所有扇区始终显示，重复点击保持选中。共享源代码在 `assets/cases/pie3d-shared/`，采用本地打包的 Three.js，使用 `components/react-bits` 的构建命令。

3D 图表结构已区分：`pie-3d` 为无中间镂空的实心饼图；`pie-3d-rise` 为镂空环形图。普通饼图、双层环形及两种 3D 图表均采用等宽直线分割缝。

## 立体图拖拽 · 录屏修正

面积图与柱状图已按用户录屏改用 Three.js 环绕相机。镜头绕场景中心旋转，拖动时固定距离，底座、坐标轴和数据一起转动；取消逐帧自动适配及强制拉平，支持接近侧面视角。默认视角保持水平，点击重置可恢复。原柱宽、组内／组间空隙的世界坐标不变。共享源码与构建说明见 `assets/cases/perspective-area/README.md`。

## 2026-12-02 案例补充

沿用本地最新的七组一级导航和 32 个二级分类，收录 23 个带来源的新案例，全部二级分类均有内容。新增 Apache ECharts 官方案例 8 个（折线、柱状、散点、雷达及桑基）；Ant Design 内容组件示例 7 个、反馈与导航示例 7 个；DataV 官方整页大屏示例 1 个。各组均保存上游源代码、固定版本、许可与本地打包产物，并明确标记为官方开源示例，未称作商业项目。新增案例下方的「查看来源」可打开原始示例。

原有本地 Nouver 首页、案例说明格式和隐私清理一并保留。官方示例中的数字为样本数据，不是实时业务指标；收藏仍仅保存在当前浏览器。各案例构建命令与测试记录见对应目录。

## 预览样式统一 · 2026-12-02

新增的 8 个 ECharts 图表和 14 个 Ant Design 组件预览统一引用 `assets/cases/preview-theme.css`，沿用原图表的深蓝径向渐变、浅色文字、蓝青配色与低对比边线。ECharts 增加独立展示主题适配层；Ant Design 使用本地原生暗色样式／算法并适配深蓝表面。官方来源原文、示例数据与交互时间轴保留；网站外层、原有案例及完整首页／大屏作品保持各自既定视觉。

## 吸顶／吸底悬浮导航

「网站交互 → 交互」加入吸顶悬浮与吸底悬浮两个本地案例，共用 `assets/cases/sticky-navigation/`。按用户指定的本站 Card Nav 案例取色和尺寸：近黑画布 `#101014`、深灰玻璃感导航、18px 圆角、60px 条高和白色渐变按钮。页面包含独立滚动内容、方向对应的菜单展开、锚点跳转、操作反馈及返回开头；这两个案例是本站本地实现，参考 Card Nav 的视觉规范，并非 React Bits 的新增官方组件。

## 免费简洁效果补充 · 2026-12-02

沿用当前目录，新增 71 个效果，共 131 个案例。网站交互的首页仍为原有 5 个，没有新增。预览采用本站深蓝渐变、蓝青强调色和既有圆角，保留可复用的动作，排除复杂首页与背景特效。

| 来源 | 新增 | 接入方式 |
| --- | ---: | --- |
| Animata | 22 | MIT 官方 TSX 原源与主题适配，包含指定 hover-interaction |
| React Bits | 20 | 免费网站应用组件，遵循 MIT + Commons Clause，原组件缓存不公开分发 |
| LottieFiles | 8 | 免费原始矢量动画、本地播放与配色适配，保留作者与 Lottie Simple License |
| 易知微 EasyV | 8 | 依据公开组件文档做本地交互实现，使用示例数据 |
| ThreeUI Community | 4 | MIT 轻量组件：图标按钮、开关、邻近导航、文字滑移 |
| MotionSites / Uiverse | 9 | MotionSites 免费条目对应的原作者 MIT 原稿，保留原源与署名 |

每组目录的 catalog、inventory 和 source-manifest 记录收录项目、取舍和来源。React Bits 仅作为网站应用使用，不提供独立组件下载包；其原始注册源与组件缓存位于忽略的 `.cache/`，构建时按官方 URL 和 SHA-256 重新取得。其他开源或动画来源保留各自允许的原文件及许可证。验证范围见 `verification/free-collection-20261202.md`。

## 本轮反馈修订 · 2026-12-02

移除旧「Flip Counter · 数字翻牌」案例，数值显示分类保留其余4例；旧链接会回退到该分类首例。地图点位改为青绿色／黄色扁平圆点、白细边及轻薄外圈，SVG和PNG导出同步，原8个街镇的边界、标签、坐标保留。

新增7个以「EasyV ·」开头的图表案例：环形旋转轮播、折线轴提示轮播、柱状逐条显示、排名条翻页轮播、仪表指针动画、水位波浪与预警、散点数据过渡。它们按具体官方文档的交互说明做成本地参考实现，沿用本站深蓝主题；原8个EasyV数字／表格／联动案例保留。项目现共137个案例，首页仍为原有5个。

## 视频参考首页与说明格式 · 2026-12-02

根据新提供视频的三个片段，向「网站交互 → 首页」加入弧形卡包、纵深海报和书页首页。弧形卡包初始只展示封面，悬停／聚焦／点击后展开四张分类卡，离开收起；纵深海报支持拖动、滚轮、键盘及本地放大查看；书页用 28 段双面纸面连续弯曲，拖动可控制进度，支持目录和跨页跳转。这些为参考动作的本地实现，不是原站源码。页面文案与内容已泛化，照片复用项目已有本地 AI 素材；私有视频、截图及分析帧不公开分发。来源记录与观察到的动作、补充交互的边界见 `verification/home-video-20261202/reference-analysis.json`。

当前共 140 个案例，首页 8 个，沿用 7 个一级分组、32 个二级分类。全部 140 条案例说明统一为一段简介加带加粗标签的列表，按实际情况列出动效、交互、按键、参数与实现；没有已知独立动画、键盘操作或参数的条目不补空项。保留来源、许可、版本及原有细节，逐条对照见 `verification/description-format/`。

数据、路由、收藏及 DOM／几何检查已通过；当前浏览器连接超时，三项新效果的真实渲染、CSS 3D 合成及视觉对照尚未验收，记录为 `blocked`。详见 `verification/home-video-20261202/design-qa.md`。
