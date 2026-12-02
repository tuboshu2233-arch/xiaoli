const icons={grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',monitor:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/>',phone:'<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M10 5h4m-3 14h2"/>',panels:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 8h18M9 8v13"/>',external:'<path d="M14 3h7v7m0-7L10 14M9 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-4"/>','arrow-up-right':'<path d="M6 18 18 6M6 6h12v12"/>',search:'<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>',plus:'<path d="M12 5v14M5 12h14"/>',list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>',play:'<path d="m8 5 11 7-11 7V5Z"/>',pause:'<path d="M8 5v14M16 5v14"/>',left:'<path d="m15 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',refresh:'<path d="M20 7v5h-5M4 17v-5h5M6 6a8 8 0 0 1 13 3M5 15a8 8 0 0 0 13 3"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V6a4 4 0 1 1 8 0v4"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',check:'<path d="m5 12 4 4L19 6"/>',folder:'<path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',arrow:'<path d="M4 12h16m-6-6 6 6-6 6"/>'};
function icon(name){return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]||icons.grid}</svg>`;}
function hydrateIcons(root=document){root.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));}
const $=s=>document.querySelector(s);const $$=s=>[...document.querySelectorAll(s)];
function escapeHTML(value){return String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function readStore(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}}
function saveStore(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true}catch{toast('浏览器存储空间不足，暂时无法保存');return false}}
const taxonomy={
  "头像": {
    "english": "Avatar",
    "description": "头像展示、头像组及状态变化。"
  },
  "徽标": {
    "english": "Badge",
    "description": "消息计数、状态标记与提醒动效。"
  },
  "日历": {
    "english": "Calendar",
    "description": "日期切换、日程展示与日历动效。"
  },
  "卡片": {
    "english": "Card",
    "description": "卡片的展开、层叠与状态切换。"
  },
  "图片轮播": {
    "english": "Carousel",
    "description": "图片轮播、层叠卡片与 Banner 切换。"
  },
  "折叠面板": {
    "english": "Collapse",
    "description": "内容面板的展开与收起。"
  },
  "评论": {
    "english": "Comment",
    "description": "评论内容、回复与反馈展示。"
  },
  "描述列表": {
    "english": "Descriptions",
    "description": "字段与详情信息的组合展示。"
  },
  "空状态": {
    "english": "Empty",
    "description": "无内容、无结果与占位反馈。"
  },
  "图片": {
    "english": "Image",
    "description": "图片展示、缩放与查看动效。"
  },
  "列表": {
    "english": "List",
    "description": "列表滑动、编辑与内容切换。"
  },
  "气泡卡片": {
    "english": "Popover",
    "description": "轻量浮层与就近信息提示。"
  },
  "数值显示": {
    "english": "Statistic",
    "description": "数字翻牌、指标更新与数值变化。"
  },
  "饼图": {
    "english": "Pie Chart",
    "description": "饼图、环形图与双层圆环的动态展示。"
  },
  "表格": {
    "english": "Table",
    "description": "表格滚动、固定列与数据阅读。"
  },
  "地图": {
    "english": "Map",
    "description": "地理分布、地图流光与空间场景。"
  },
  "抽屉": {
    "english": "Drawer",
    "description": "保留页面上下文，在侧边查看详情。"
  },
  "导航": {
    "english": "Navigation",
    "description": "标签与侧栏的展开、切换。"
  },
  "状态反馈": {
    "english": "Status",
    "description": "操作结果、过程与状态变化的反馈展示。"
  },
  "折线图": {
    "english": "Line Chart",
    "description": "数据趋势与折线图动效。"
  },
  "3D图表": {
    "english": "3D Chart",
    "description": "立体饼图、柱体与空间感图表的动态展示。"
  }
};
Object.assign(taxonomy,{
  '加载':{english:'Loading',description:'旋转、弹跳、波形与粒子的加载等待动画。'},
  '支付':{english:'Payment',description:'支付成功与支付失败的成对结果反馈动效。'},
  '点击切换':{english:'Click Toggle',description:'点击切换两种状态的动态图标，来自 UseAnimations 的原始资源。'},
  '悬停':{english:'Hover',description:'鼠标悬停播放、移开反向恢复的动态图标。'},
  '首页':{english:'Home',description:'网站首页的首屏构图、视觉动效与开场体验。'},
  '交互':{english:'Interaction',description:'网站中的滚动悬浮、鼠标反馈与操作交互。'},
  '柱状图':{english:'Bar Chart',description:'柱形、条形与堆叠图的数据展示动效。'},
  '散点图':{english:'Scatter Plot',description:'散点分布、气泡与点位变化的动态展示。'},
  '其他':{english:'Other Charts',description:'雷达图、仪表盘、桑基图等其他图表形式。'},
  '后台':{english:'Admin',description:'后台管理系统的页面流程与操作交互案例。'},
  '可视化':{english:'Visualization',description:'数据可视化的展示与交互案例。'}
});
const navigationGroups=[
  {name:'网站交互',children:['首页','交互']},
  {name:'图表',children:['饼图','3D图表','折线图','柱状图','散点图','其他']},
  {name:'数据展示',children:['表格','数值显示','地图']},
  {name:'内容展示',children:['头像','徽标','日历','卡片','图片轮播','评论','描述列表','图片','列表']},
  {name:'交互反馈',children:['折叠面板','空状态','气泡卡片','抽屉','导航','加载','状态反馈','支付']},
  {name:'icon交互',children:['点击切换','悬停']},
  {name:'交互案例',children:['后台','可视化']}
];
const navigationSubgroups={};
function groupLeaves(group){return group.children.flatMap(category=>navigationSubgroups[category]||[category]);}
function categoryParent(category){return Object.keys(navigationSubgroups).find(name=>navigationSubgroups[name].includes(category))||'';}
function categoryGroup(category){return navigationGroups.find(group=>groupLeaves(group).includes(category))?.name||'';}
const seed=[
  {
    "id": "loading-ldrs",
    "title": "加载动画合集 · LDRS",
    "category": "加载",
    "kind": "embed",
    "asset": "assets/cases/loading-ldrs/index.html?v=2",
    "url": "assets/cases/loading-ldrs/index.html?v=2",
    "previewLayout": "icons",
    "animated": true,
    "source": "UI Ball · Griffin Johnston",
    "collectionType": "组件案例",
    "caption": "44 种官方加载动画 · 搜索 / 调色 / 大小 / 速度",
    "note": "UI Ball 官方 LDRS 加载动画合集的本地接入页，把 44 种等待形态放在同一屏对照，用来挑选与页面语气匹配的 loading 样式，而不是只用默认转圈。\n- 动效：每种组件都是独立循环的 CSS 动画，形态各成一派——线环旋转、条形波形、点阵跳动、粒子收放；节奏差异就是选型的依据。\n- 交互：中英文搜索快速筛形态，颜色、大小、速度三档统一调节，另有全局暂停／继续，方便逐帧看细节。\n- 实现：LDRS 1.1.9 官方 Web Components 本地打包，不依赖外部 CDN；遵循系统 prefers-reduced-motion，开启「减少动态效果」时降级为静态。\n- 注意：颜色、尺寸、速度是演示参数，落地时应收敛成项目内唯一规格，否则同一页面会出现好几种等待语言。",
    "provenance": "https://uiball.com/ldrs/",
    "verifiedOn": "2026-11-13"
  },
  {
    "id": "payment-orbit",
    "title": "环形聚合 · 支付结果",
    "category": "支付",
    "kind": "embed",
    "asset": "assets/cases/payment-orbit/index.html?v=2",
    "url": "assets/cases/payment-orbit/index.html?v=2",
    "previewLayout": "component",
    "animated": true,
    "source": "用户提供的花瓣参考动图",
    "collectionType": "参考动效复现",
    "caption": "成功 / 失败并列 · 圆环聚合 · 重播与循环",
    "note": "参考花瓣动图复现的支付结果动效，成功与失败并排同屏，用在支付、提交、审批这类需要「过程可见、结果定格」的场景。\n- 动效：分三段推进——圆弧沿环形路径闭合，表示处理中；环形收拢成实心圆，表示落定；最后结果描边展开，成功转绿色勾号、失败转红色叉号。\n- 交互：成功／失败可各自重播，也可一键同时重播；支持循环播放与整体调速，便于逐段核对节奏。\n- 结构：两组共用同一套路径与时间轴，只有颜色和末帧图形不同，所以左右对比一眼就能看出差异。\n- 实现：本地矢量图形绘制，几何随容器缩放不失真；原始 GIF 保存在案例 reference 目录，可展开与原图比对。\n- 注意：这是按参考动图校准的复现，不是原作者的原始工程，时间轴的取舍以本地版本为准。",
    "provenance": "https://huaban.com/pins/5594860161",
    "verifiedOn": "2026-11-13"
  },
  {
    "id": "payment-pop",
    "title": "弹跳粒子 · 支付结果",
    "category": "支付",
    "kind": "embed",
    "asset": "assets/cases/payment-pop/index.html?v=2",
    "url": "assets/cases/payment-pop/index.html?v=2",
    "previewLayout": "component",
    "animated": true,
    "source": "用户附件 · payment.gif",
    "collectionType": "参考动效复现",
    "caption": "绿色成功 / 红色失败 · 放大回弹与粒子散射",
    "note": "参考 payment.gif 复现的弹跳型支付结果：和环形聚合讲同一件事，但语气更轻、更有情绪，适合高频小额支付。\n- 动效：图标先放大过冲再回弹落定，彩色圆点向中心收拢；成功后粒子向外散射，失败用同一节奏收束并转红，动作一致、结论不同。\n- 交互：单独重播、同时重播、循环与调速，两组结果并排摆放，方便直接对比两套情绪。\n- 参数：粒子数量、散射角度与回弹幅度都是参数化值；失败色沿用站点约定的 #ee6269，粒子颜色随结果同步。\n- 实现：本地实现，原始 GIF 保存在案例目录，可对照原节奏。",
    "provenance": "用户附件 · payment.gif",
    "verifiedOn": "2026-11-13"
  },
  {
    "id": "depth-carousel",
    "title": "纵深轮播 · Depth Carousel",
    "category": "图片轮播",
    "kind": "embed",
    "asset": "assets/cases/depth-carousel/index.html?v=4",
    "url": "assets/cases/depth-carousel/index.html?v=4",
    "previewLayout": "component",
    "animated": true,
    "source": "React Bits",
    "collectionType": "组件案例",
    "caption": "拖动 / 滚轮 / 方向键 · 自动轮播",
    "note": "React Bits 的纵深轮播本地接入：卡片沿 Z 轴分层排开，靠纵深而不是横向位移制造空间感，适合图片或内容卡片的氛围型轮播。\n- 动效：当前卡片居中且最近，两侧卡片按纵深依次缩小、外移、倾斜并叠加模糊；切换时整组沿纵深平滑推进一步，前后遮挡关系始终连贯。\n- 交互：拖拽、滚轮与左右方向键都能切换；鼠标悬停或键盘聚焦时自动轮播暂停，移开恢复，不会和手动操作抢控制权。\n- 参数：纵深、间距、倾斜角、模糊量四项可调，本案例按指定值接入；模糊量给得越大，前后的层次越像真实景深。\n- 实现：官方 JS-CSS 源码本地打包，示例图片随案例存放，可直接换成业务图。",
    "provenance": "https://reactbits.dev/components/depth-carousel",
    "verifiedOn": "2026-11-13"
  },
  {
    "id": "animated-list",
    "title": "弹性列表 · Animated List",
    "category": "列表",
    "kind": "embed",
    "asset": "assets/cases/animated-list/index.html?v=1",
    "url": "assets/cases/animated-list/index.html?v=1",
    "previewLayout": "component",
    "animated": true,
    "source": "React Bits",
    "collectionType": "组件案例",
    "caption": "Pop 入场 · 深色主题 · 点击与键盘选择",
    "note": "React Bits 弹性列表：条目以 Pop 方式逐条弹入，适合消息流、动态流、任务列表这类「持续有新内容进来」的界面。\n- 动效：每条从下方微微缩小并平移，带一次轻微过冲后落定；多条按固定间隔错峰出现，读起来像一条条消息落到列表上。\n- 交互：点击或方向键选择条目，当前项高亮；重播按钮可重新播放整套入场，便于反复确认节奏。\n- 结构：四条固定示例数据；条目高度一致时节奏最稳，替换为业务数据要保持同样的行高，否则错峰会被拉长。\n- 实现：官方原始组件，本地打包，深色主题。",
    "provenance": "https://reactbits.dev/components/animated-list",
    "verifiedOn": "2026-11-13"
  },
  {
    "id": "scroll-stack",
    "title": "滚动堆叠 · Scroll Stack",
    "category": "图片轮播",
    "kind": "embed",
    "asset": "assets/cases/scroll-stack/index.html?v=4",
    "url": "assets/cases/scroll-stack/index.html?v=4",
    "previewLayout": "stack",
    "animated": true,
    "source": "React Bits",
    "collectionType": "组件案例",
    "caption": "滚动推进 · 卡片缩放与堆叠",
    "note": "React Bits 滚动堆叠：滚动时卡片被「粘住」并逐层压叠，适合作品集、图文长页这类需要纵向叙事的页面。\n- 动效：向下滚动，上一张逐渐缩小并被下一张覆盖，形成一层层堆叠；反向滚动时逐层回退，任何时刻都只有一张处于焦点。\n- 交互：由容器内滚动驱动，不需要额外按钮，滚动位置本身就是进度。\n- 参数：600px 高度容器展示 5 张本地示例照片；缩放比例与纵向偏移决定堆叠的密度和露出量。\n- 实现：保留原始组件源码，仅替换图片与容器尺寸，交互逻辑未改动。",
    "provenance": "https://reactbits.dev/components/scroll-stack",
    "verifiedOn": "2026-11-13"
  },
  {
    "id": "card-nav",
    "title": "菜单联动卡片 · Card Nav",
    "category": "折叠面板",
    "kind": "embed",
    "asset": "assets/cases/card-nav/index.html?v=1",
    "url": "assets/cases/card-nav/index.html?v=1",
    "previewLayout": "component",
    "animated": true,
    "source": "React Bits",
    "collectionType": "组件案例",
    "caption": "点击展开 · Rise 卡片入场",
    "note": "React Bits 卡片式导航：点击汉堡图标展开三组导航卡片，卡片以 Rise 方式入场，适合站点的二级菜单或功能入口。\n- 动效：点击后菜单图标自身先变形，三组卡片自下而上错峰升起，伴随轻微缩放落定，开合是可逆的同一套动作。\n- 交互：再次点击收起；卡片内链接点击后在本地提示目标地址，避免预览页直接跳出。\n- 结构：三组卡片按列排布，每组含标题与若干链接；条目数量变化时列宽自动均分，不会挤成一条。\n- 实现：官方 JS-CSS 原始组件，本地打包。",
    "provenance": "https://reactbits.dev/components/card-nav",
    "verifiedOn": "2026-11-13"
  },
  {
    "id": "icon-click-toggle",
    "title": "点击切换图标 · 37 个",
    "category": "点击切换",
    "kind": "embed",
    "asset": "assets/cases/icon-click-toggle/index.html?v=1",
    "url": "assets/cases/icon-click-toggle/index.html?v=1",
    "previewLayout": "icons",
    "animated": true,
    "source": "UseAnimations",
    "collectionType": "组件案例",
    "caption": "原始动态图标 · 点击切换 / 再点恢复",
    "note": "UseAnimations 的点击切换图标合集，收录 37 个二态图标，用于播放、收藏、菜单、开关这类「一次点击换一种状态」的按钮。\n- 动效：点击时按 Lottie 时间轴从第一态形变到第二态，再点反向播放回第一态；两态之间是连续形变，不是直接替换图形，所以过程本身就带信息。\n- 交互：中英文搜索定位图标，键盘可切换状态，一键重置恢复全部初始态。\n- 实现：37 个原始 Lottie 资源随案例本地保存，Lottie Web 播放，不依赖外链。\n- 注意：形变类图标对触发时机敏感，接入时应绑定点击而非悬停，否则会出现「还没点就变完」的错觉。",
    "provenance": "https://useanimations.com/zh/interactions/click-toggle",
    "verifiedOn": "2026-11-13"
  },
  {
    "id": "icon-hover",
    "title": "悬停图标 · 21 个",
    "category": "悬停",
    "kind": "embed",
    "asset": "assets/cases/icon-hover/index.html?v=1",
    "url": "assets/cases/icon-hover/index.html?v=1",
    "previewLayout": "icons",
    "animated": true,
    "source": "UseAnimations",
    "collectionType": "组件案例",
    "caption": "原始动态图标 · 悬停播放 / 移开反向恢复",
    "note": "UseAnimations 的 21 个悬停图标：移入正向播放、移出反向回退，适合列表、详情页里的轻量反馈。\n- 动效：移入正向播到末帧后停住，移出时倒放回首帧，视觉上像沿原路返回，比重播克制得多。\n- 交互：悬停、键盘聚焦（等同悬停）、手机点击；支持搜索筛选。\n- 实现：原始 Lottie 资源本地保存，正向与反向共用同一条时间轴，所以来回路程等长。\n- 注意：一组图标的速度需要统一，否则同屏会出现快慢不齐；倒放时长也无法单独调整。",
    "provenance": "https://useanimations.com/zh/interactions/hover",
    "verifiedOn": "2026-11-13"
  },
  {
    "id": "gallery-heading",
    "title": "环绕画廊标题 · Gallery Heading",
    "category": "首页",
    "kind": "embed",
    "asset": "assets/cases/gallery-heading/index.html?v=4",
    "url": "assets/cases/gallery-heading/index.html?v=4",
    "previewLayout": "website",
    "animated": true,
    "source": "ThreeUI · Matte Rise",
    "collectionType": "组件案例",
    "caption": "悬停卡片减速 · 拖动跟随鼠标双向旋转",
    "note": "ThreeUI · Matte Rise 注册源码的环绕画廊标题：卡片沿一条透视椭圆轨道排布，中心留给大标题，适合作为作品集或品牌首页的第一屏。\n- 动效：卡片在轨道上匀速环绕，越靠近镜头越大、越远越小并压暗，整组缓慢自转形成纵深；卡片表面是哑光噪点质感而非高光塑料。\n- 交互：悬停落在实际卡片轮廓内时，转速平滑降到约四分之一；按住拖动时，鼠标在轨道上的位置直接映射为旋转角，向上、向下与反向都能拖，自动转动不会抢占手势；松手后平滑衔接回自转。\n- 按键：空格切换预览，Esc 停止。\n- 参数：主标题 400 字重、1.15 标题倍率；旋转走弹簧插值，所以启停都不是硬切。\n- 实现：三个注册文件按 SHA-256 校验后原样保留，新增交互通过独立构建扩展，原文件哈希保持一致。",
    "provenance": "https://threeui.com/source-code/gallery-heading.json",
    "sourceRevision": "8e42d2d5b4971bfc4d3c485112c3c51909e20a61b8842bc0dcd8db3ffe2d253a",
    "verifiedOn": "2026-11-13"
  },
  {
    "id": "masked-heading",
    "title": "视频遮罩标题 · Masked Heading",
    "category": "首页",
    "kind": "embed",
    "asset": "assets/cases/masked-heading/index.html?v=2",
    "url": "assets/cases/masked-heading/index.html?v=2",
    "previewLayout": "website",
    "animated": true,
    "source": "React Bits · David Haz",
    "collectionType": "组件案例",
    "caption": "视频填充文字 · 聚光灯 · 鼠标视差 · 缩放入场",
    "note": "React Bits MaskedHeading 的视频填充标题：文字内部透出视频画面，常用于品牌首屏的大字标题，字就是容器。\n- 动效：整块标题进入视口时从略小放大到位；视频在字形内部持续播放，鼠标移动带动 34px 视差，180px 聚光灯跟随光标提亮局部。\n- 交互：可重播入场，可暂停／播放视频，方便停在某一帧看字形与画面的关系。\n- 参数：主标题统一为 Website Home Style，描边宽度与聚光灯半径按指定配置接入，改文案只需换文字层。\n- 实现：官方 JS-CSS 组件搭配 GSAP 构建；示例视频与从视频提取的封面均本地保存，可直接替换。",
    "provenance": "https://reactbits.dev/text-animations/masked-heading",
    "verifiedOn": "2026-11-12"
  },
  {
    "id": "report-home-gallery",
    "title": "述职首页 · 无缝循环画廊",
    "category": "首页",
    "kind": "embed",
    "asset": "assets/cases/report-home-gallery/index.html?v=4",
    "url": "assets/cases/report-home-gallery/index.html?v=4",
    "previewLayout": "report-home",
    "animated": true,
    "source": "用户提供网站",
    "collectionType": "首页动效",
    "caption": "标题入场 · 无缝循环 · 拖动与方向键浏览",
    "note": "从述职网站提取的独立首页效果：标题遮罩入场加弧形画廊无缝循环，用于作品集式的开场。\n- 动效：标题两行以遮罩上推方式依次入场；画廊横向匀速流动，卡片在视口两侧按弧形遮罩渐隐；靠复制一组内容接在末尾实现首尾无缝，看不到回弹点。\n- 交互：鼠标与触摸拖动、方向键浏览，松手后回到自动循环。\n- 范围：只保留首页，章节导航、展开述职入口、正文与项目详情页均已移除，避免把个人内容暴露在展示页。\n- 实现：GSAP 驱动，图片与动画资源均本地化。",
    "provenance": "https://report.xiaoli233.top/?v=20261027-chevron#projects",
    "verifiedOn": "2026-11-12"
  },
  {
    "id": "regulatory-dashboard",
    "title": "监管驾驶舱 · 交互动效",
    "category": "后台",
    "kind": "video",
    "asset": "assets/cases/regulatory-dashboard/interaction.mp4",
    "poster": "assets/cases/regulatory-dashboard/poster.png",
    "animated": true,
    "source": "用户提供 MP4",
    "collectionType": "交互案例",
    "caption": "监管驾驶舱交互动效 · 原始视频",
    "note": "监管驾驶舱交互动效的原始录屏，作为后台类交互的参考样本，看的是操作节奏而不是视觉风格。\n- 内容：完整呈现驾驶舱内的指标联动、图表切换与下钻过程，转场顺序与停留时间可直接对照。\n- 交互：播放、暂停、循环与全屏查看，逐段慢看。\n- 实现：保留原始 MP4，未裁剪未重绘，画面比例与原录制一致。\n- 注意：这是视频记录而非可交互组件，具体参数要回到原始工程取值，不要按画面目测反推。",
    "provenance": "监管驾驶舱-交互动效.mp4",
    "verifiedOn": "2026-11-12"
  },
  {
    "id": "pinghu-map",
    "title": "平湖市 · 街镇分区图",
    "category": "地图",
    "kind": "embed",
    "asset": "assets/cases/pinghu-map/index.html",
    "url": "assets/cases/pinghu-map/index.html",
    "allowDownloads": true,
    "allowSameOrigin": true,
    "source": "用户提供本地页面",
    "collectionType": "交互案例",
    "caption": "平湖市八街镇交互地图 · 不含乍浦镇",
    "note": "平湖市八街镇的分区交互地图，按 GeoJSON 边界绘制，已剔除乍浦镇，用于区域数据的空间展示。\n- 动效：悬停街镇时描边高亮并轻微浮起，点击定位到该镇并展开详情；缩放时边界与标签同步重绘，不失真、不错位。\n- 交互：缩放浏览、图层开关与透明度调节，并可导出 PNG / SVG / GeoJSON。\n- 底图：默认叠加 OpenStreetMap 在线道路底图，可在图层设置里切回纯色分区，离线或多屏投放时更稳。\n- 实现：本地 GeoJSON 数据，分区与导出共用同一坐标系；导出为矢量，可直接进汇报材料。",
    "provenance": "http://127.0.0.1:8765/",
    "verifiedOn": "2026-11-12"
  },
  {
    "id": "chengtou-finance",
    "title": "城投业财融合一体化数据驾驶舱",
    "category": "可视化",
    "kind": "embed",
    "asset": "assets/cases/chengtou-finance/index.html",
    "url": "assets/cases/chengtou-finance/index.html",
    "previewLayout": "dashboard",
    "source": "用户提供 HTML",
    "collectionType": "交互案例",
    "caption": "独立驾驶舱 · 可打开完整效果",
    "note": "从城投业财融合管理平台 HTML 中提取的独立数据驾驶舱，只保留大屏视图。\n- 动效：指标卡、图表与筛选联动，切换口径时数据平滑过渡，不闪断、不重排。\n- 交互：顶部筛选切换统计口径，图表跟随联动，点击可查看明细。\n- 范围：已移除后台管理页面与后台切换入口，避免把内部系统整块暴露在展示环境。\n- 注意：图表数据为示例数据，接入真实数据需替换数据源并重新核对口径，不要直接沿用画面里的数值。",
    "provenance": "城投业财融合管理平台.html",
    "verifiedOn": "2026-11-12"
  },
  {
    "id": "glass-home",
    "title": "玻璃折射 · 网站首页",
    "category": "首页",
    "kind": "embed",
    "asset": "assets/cases/glass-home/index.html",
    "url": "assets/cases/glass-home/index.html",
    "animated": true,
    "previewLayout": "website",
    "source": "用户视频参考",
    "collectionType": "交互原型",
    "caption": "根据提供视频实现的玻璃折射首页 · 拖动旋转 / 切换标题",
    "note": "按 Design World 参考视频复现的玻璃折射首页：近黑底、大字排版与一块旋转的圆角玻璃体。\n- 动效：玻璃体绕轴缓慢旋转，后方文字经折射后位移、放大并出现分光边缘；鼠标移动带来轻微视差，停顿处仍能看清字形。\n- 交互：拖动旋转、双击复位、暂停／恢复运动；用箭头、圆点、导航或左右方向键切换标题。\n- 参数：折射率 1.43，按玻璃出射位置与文字平面求交、直接采样完整文字纹理；对过大位移做限制，对临界角做平滑处理。\n- 实现：Three.js 0.187.0 本地打包，无外部 CDN；不渲染多次内反射产生的文字副本，属于参考视频的艺术化复现，不是物理精确模拟。",
    "referenceAsset": "assets/cases/glass-home/reference.mp4",
    "verifiedOn": "2026-11-12"
  },
  {
    "id": "nouver-home",
    "title": "时尚影像首页 · Nouver",
    "category": "首页",
    "kind": "embed",
    "asset": "assets/cases/nouver-home/index.html?v=1",
    "url": "assets/cases/nouver-home/index.html?v=1",
    "animated": true,
    "previewLayout": "website",
    "source": "用户视频参考",
    "collectionType": "首页动效复现",
    "caption": "环形影像带 · 关键词乱码切换 · 提示词自动打字 · 品牌墙滚动",
    "note": "按 Nouver 首页录屏复现的时尚影像首页：点阵近黑底、圆角导航条、衬线大标题，中部一条环形影像带。\n- 动效：标题关键词每 2.4 秒以乱码加模糊的故障效果换词；18 张卡片沿环形分布，越靠两侧越大，整体持续向右缓慢流动，形成向前包拢的弧面；底部品牌墙无缝滚动并在两端淡出。\n- 交互：提示框按 4 条句子循环逐字打字，聚焦输入框即暂停；竖屏减为 10 张卡片并重新排布，避免卡片叠压文案。\n- 参数：卡片位置 x = ±47*(|u| + 1.45|u|^3.4)/2.45，横向缩放 1 + 4.4|u|^3、纵向 1 + 9.4|u|^3.1；页面以 --u = min(1vw,1.35vh) 为统一缩放单位，竖屏与窄屏单独重排。\n- 实现：6 张暗调时尚摄影由 AI 生成，Instrument Serif 字体本地自托管，均随案例保存；遵循 prefers-reduced-motion。",
    "referenceAsset": "assets/cases/nouver-home/reference.mp4",
    "verifiedOn": "2026-11-19"
  },
  {
    "id": "double-ring-carousel",
    "title": "双层旋转轮播饼图",
    "category": "饼图",
    "kind": "embed",
    "asset": "assets/cases/double-ring-carousel/index.html?v=2",
    "url": "assets/cases/double-ring-carousel/index.html?v=2",
    "animated": true,
    "source": "用户提供",
    "collectionType": "开发交付效果",
    "note": "双层圆环同步旋转的占比图：把分类轮播与中心读数合成一个组件，适合大屏上的构成展示。\n- 动效：内外两层同步转动，把当前分类的扇区转到正上方；中心名称、人数与占比随转动同步换值，每 2.5 秒自动切一次。\n- 交互：可暂停／继续，点击图例直接切到该分类，暂停时图例仍可用。\n- 参数：内外环分割缝为等宽直线，色板按分类成对渐变（暖橙、青、蓝、冰蓝）；当前数据为示例数据。\n- 实现：从用户交付包直接提取，轮播、暂停与图例切换逻辑保持原样，仅调整分割缝。",
    "provenance": "双层旋转轮播饼图-开发交付.zip",
    "verifiedOn": "2026-11-10"
  },
  {
    "id": "ppt-cover",
    "title": "图片轮播 · 主次层级",
    "category": "图片轮播",
    "interaction": "轮播切换",
    "data": "图片 / 卡片",
    "kind": "embed",
    "source": "PPT 动效参考 · AI 生成图片",
    "slide": 25,
    "note": "复刻 PPT 第 25 页的主次层级轮播：侧图被点中后位移、放大并换层，用来在同一屏里切换主视觉。\n- 动效：点击侧图，它连续平移并放大到主位，原主图同时缩回侧位，卡片层级随之交换；位移与缩放叠在同一条时间轴上，没有停顿感。\n- 交互：点击两侧图片、滑动、左右方向键切换，也可开启自动播放。\n- 素材：改用重新生成的高清山景图，原始 PPT 动图固定在右上角，方便对照运动方式。\n- 注意：录屏里的按钮改为网页控件与 HTML 文案，看清的是交互本身，而不是录制时的点击动画。",
    "asset": "assets/cases/ppt-cover/index.html?v=7",
    "animated": true,
    "collectionType": "PPTX 动效复现",
    "provenance": "用户提供的分享.pptx，第 25 页原始动态",
    "poster": "assets/posters/image25.png",
    "url": "assets/cases/ppt-cover/index.html?v=7",
    "caption": "点击两侧图片切换 · 支持滑动与左右方向键",
    "previewLayout": "component",
    "sourceRevision": "00063cccb5b82b35a3f66dfcb9470a8b7035b58c18c013a959420f926f1bd28b",
    "verifiedOn": "2026-11-13",
    "imageSource": "Built-in image_gen · 2026-11-13",
    "generatedAssets": "assets/generated/carousel-hd/generation-prompts.json"
  },
  {
    "id": "ppt-table",
    "title": "榜单列表 · 表格滚动",
    "category": "表格",
    "interaction": "滚动展示",
    "data": "表格 / 列表",
    "kind": "embed",
    "source": "分享.pptx",
    "slide": 21,
    "note": "复刻 PPT 第 21 页的榜单滚动：表头固定，数据行按固定节奏向上循环，适合展示长榜单。\n- 动效：每 1.8 秒整行上移一行，末尾行绕回顶部，形成不断流的榜单；行高与字号在滚动中保持不变。\n- 交互：悬停即暂停，点击行可高亮查看。\n- 实现：按原图还原的本地 HTML 复刻，数据为示例数据。",
    "asset": "assets/cases/ppt-table/index.html",
    "animated": true,
    "collectionType": "PPTX 收藏",
    "provenance": "用户提供的分享.pptx，第 21 页原始动态"
  },
  {
    "id": "ppt-carousel",
    "title": "按钮轮播 · 场景切换",
    "category": "图片轮播",
    "interaction": "轮播切换",
    "data": "图片 / 卡片",
    "kind": "embed",
    "source": "PPT 动效参考 · AI 生成图片",
    "slide": 24,
    "note": "复刻 PPT 第 24 页的按钮轮播：左右按钮推动整幅场景横向切换。\n- 动效：点击左／右按钮，当前画面向反方向退场，下一张从另一侧推入；位移连续、中间不留白，两张图在边界处交接。\n- 交互：按钮、滑动、方向键三种方式等价切换，任一种都能得到同一节奏。\n- 素材：改用重新生成的高清餐厅图；按钮与「左右切换选择」改用清晰的网页控件与文字，原始动图留在右上角对照。",
    "asset": "assets/cases/ppt-carousel/index.html?v=7",
    "animated": true,
    "collectionType": "PPTX 动效复现",
    "provenance": "用户提供的分享.pptx，第 24 页原始动态",
    "poster": "assets/posters/image24.png",
    "url": "assets/cases/ppt-carousel/index.html?v=7",
    "caption": "点击左右按钮切换 · 支持滑动与方向键",
    "previewLayout": "component",
    "sourceRevision": "30bfaa3a1f27d7e105aa93745e3c2b1ff881dbc1bc1a16e284fc284bc54a3ae1",
    "verifiedOn": "2026-11-13",
    "imageSource": "Built-in image_gen · 2026-11-13",
    "generatedAssets": "assets/generated/carousel-hd/generation-prompts.json"
  },
  {
    "id": "ppt-overlap",
    "title": "叠加轮播 · 覆盖切换",
    "category": "图片轮播",
    "interaction": "轮播切换",
    "data": "图片 / 卡片",
    "kind": "embed",
    "source": "PPT 动效参考 · AI 生成图片",
    "slide": 26,
    "note": "复刻 PPT 第 26 页的叠加轮播：下一张从左侧整幅覆盖当前画面，切换像翻页而不是推移。\n- 动效：新画面从左侧边缘推入并完全覆盖旧画面；反向切换时上一张从左侧反向覆盖回来，覆盖过程始终不露底。\n- 交互：自动播放、箭头、圆点、滑动与方向键都可切换。\n- 素材：高清山景与餐厅图交替使用，原始 PPT 动图保留在右上角供比较。",
    "asset": "assets/cases/ppt-overlap/index.html?v=7",
    "animated": true,
    "collectionType": "PPTX 动效复现",
    "provenance": "用户提供的分享.pptx，第 26 页原始动态",
    "poster": "assets/posters/image26.png",
    "url": "assets/cases/ppt-overlap/index.html?v=7",
    "caption": "下一张从左侧覆盖 · 可点击箭头、圆点或滑动",
    "previewLayout": "component",
    "sourceRevision": "17821a7a89bf4e47ea56b45ebf4c3c46597bea95d0ee6de5c27f895c727057e4",
    "verifiedOn": "2026-11-13",
    "imageSource": "Built-in image_gen · 2026-11-13",
    "generatedAssets": "assets/generated/carousel-hd/generation-prompts.json"
  },
  {
    "id": "ppt-mobile",
    "title": "移动 Banner · 自动轮播",
    "category": "图片轮播",
    "interaction": "轮播切换",
    "data": "图片 / 卡片",
    "kind": "embed",
    "source": "PPT 动效参考 · AI 生成图片",
    "slide": 24,
    "note": "复刻 PPT 第 24 页的移动端 Banner，只保留 Banner 本身，用于窄屏首屏轮播。\n- 动效：三张背景横向推入切换，首尾连续循环；切换时整幅画面移动，而不是局部淡入淡出。\n- 交互：自动轮播、悬停暂停、圆点、箭头、滑动与方向键。\n- 范围：页面内其他内容已移除，只留 Banner；原始动图放在右上角对照。",
    "asset": "assets/cases/ppt-mobile/index.html?v=7",
    "animated": true,
    "collectionType": "PPTX 动效复现",
    "provenance": "用户提供的分享.pptx，第 24 页原始动态",
    "poster": "assets/posters/image23.png",
    "url": "assets/cases/ppt-mobile/index.html?v=7",
    "caption": "仅保留 Banner · 悬停暂停 · 支持滑动与方向键",
    "previewLayout": "banner",
    "sourceRevision": "c7014a673dd75574598475ec22acfe6c7268f4e6e922076ce7b69b60dab40f31",
    "verifiedOn": "2026-11-13",
    "imageSource": "Built-in image_gen · 2026-11-13",
    "generatedAssets": "assets/generated/carousel-hd/generation-prompts.json"
  },
  {
    "id": "pie-sequence",
    "title": "饼图 · 分段入场",
    "category": "饼图",
    "kind": "embed",
    "asset": "assets/cases/pie-sequence/index.html?v=2",
    "animated": true,
    "author": "Stephen Tracy",
    "source": "Analythical",
    "url": "https://analythical.com/blog/how-to-animate-pie-charts-in-powerpoint",
    "note": "按 Analythical 教程节奏复刻的饼图分段入场，对应汇报里「先看结构、再看数字」的讲述顺序。\n- 动效：各扇区按原教程节奏依次从 0 扫到目标角度，全部落位后占比标签逐个淡入，视线先跟着形状走、再落回数值。\n- 交互：点击重播可再看一次，适合现场讲解时重复演示。\n- 实现：本地 SVG 绘制，角度与标签位置按数据计算，配色沿用站点图表色板。",
    "collectionType": "教程案例"
  },
  {
    "id": "pie-focus",
    "title": "环形图 · 扇区聚焦",
    "category": "饼图",
    "kind": "embed",
    "asset": "assets/cases/pie-focus/index.html?v=3",
    "animated": true,
    "author": "Stephen Tracy",
    "source": "Analythical",
    "url": "https://analythical.com/blog/how-to-animate-pie-charts-in-powerpoint",
    "note": "环形图的扇区聚焦：把「现在在看哪一块」交给中心读数，而不是让读者自己找图例。\n- 动效：当前扇区加深并向外轻移，其余扇区降饱和度弱化；切换时中心名称与占比同步换值，视线不需要来回跳。\n- 交互：自动轮换、点击扇区、键盘选择；悬停或键盘聚焦时暂停轮换，读完再继续。\n- 参数：内外等宽直线分割，各扇区外移距离一致；数据为示例数据。",
    "collectionType": "教程案例"
  },
  {
    "id": "pie-3d",
    "title": "3D 饼图 · 点击增高",
    "category": "3D图表",
    "kind": "embed",
    "asset": "assets/cases/pie-3d/index.html?v=18",
    "previewLayout": "component",
    "animated": true,
    "source": "用户录屏 / RichCharts 交互参考",
    "url": "assets/cases/pie-3d/index.html?v=18",
    "caption": "自动轮播增高 · 手动拖拽 · 数据弹窗",
    "note": "实心 3D 饼图（中间无镂空）：点击扇区从底面增高并固定数据弹窗，用高度表达「选中」而不是数值。\n- 动效：每 2.5 秒自动切换选中扇区，所选扇区从同一底面增高、顶部亮沿抬高，弹窗显示该分类数据；切换时上一项回落，不会两块同时高起。\n- 交互：悬停预览、点击增高并固定弹窗、点击其他扇区切换、Esc 或关闭弹窗取消、图例点击同样选中、可重置；悬停与拖动时暂缓轮播，手动选择后重新计时。\n- 视角：图表不自动旋转，拖拽松手后保持当前视角，方便比对。\n- 材质：亮色顶沿、均匀半透明侧壁、清晰底面与底部轮廓，分割缝为等宽直线，画布保持不透明。",
    "collectionType": "交互原型"
  },
  {
    "id": "pie-3d-rise",
    "title": "3D 环形图 · 点击增高",
    "category": "3D图表",
    "kind": "embed",
    "asset": "assets/cases/pie-3d-rise/index.html?v=16",
    "url": "assets/cases/pie-3d-rise/index.html?v=16",
    "previewLayout": "component",
    "animated": true,
    "source": "用户录屏 / RichCharts 环形图参考",
    "caption": "自动轮播增高 · 镂空中心数据 · 文字始终正对屏幕",
    "note": "镂空 3D 环形图：增高只表示「选中」，不代表数值大小，中间镂空处留给区域与营收。\n- 动效：默认所有扇区等高；每 2.5 秒自动轮播，所选扇区从同一底面增高，中心文字随选择更新，切换时上一项回落。\n- 交互：悬停预览、拖拽视角、图例点击、暂停／继续、Esc 或重置恢复等高；重复点击保持选中，所有扇区始终可见。\n- 参数：占比保留在图例中，旋转与手动选择都不弹数据浮窗；中心文字始终平面正对屏幕，转动时不倾斜。\n- 材质：亮色顶沿、均匀半透明侧壁与清晰底面，深色底上能看到内外壁的透叠层次。",
    "collectionType": "交互原型"
  },
  {
    "id": "numbers",
    "title": "Flip Counter · 数字翻牌",
    "category": "数值显示",
    "kind": "embed",
    "asset": "assets/cases/numbers/index.html",
    "animated": true,
    "author": "Federico Vaccarezza",
    "source": "Dribbble",
    "url": "https://dribbble.com/shots/1815379-Flip-Counter",
    "note": "按 Dribbble 原作复刻的 Flip Counter：三位数字逐位翻牌，用来表现金额、计数这类需要「有分量地变化」的数值。\n- 动效：数字沿中缝折叠翻面，上一位翻完才轮到下一位，形成逐位进位；分模线与点阵底纹保留原作质感。\n- 交互：拖动右侧滑块改变数值，翻牌随拖动实时跟进。\n- 实现：本地复刻，翻片与底纹均为页面元素绘制，不依赖位图素材。",
    "collectionType": "作者作品"
  },
  {
    "id": "density",
    "title": "Xchange · 表格密度",
    "category": "表格",
    "kind": "embed",
    "asset": "assets/cases/density/index.html",
    "animated": true,
    "author": "Markiyan Vaskiv / Ralabs Design",
    "source": "Dribbble",
    "url": "https://dribbble.com/shots/11523666-Xchange-Table-Density-for-Crypto-Platform",
    "note": "Xchange 表格密度的本地复刻：用三个图标切换行高，解决「一屏到底能放多少行」。\n- 动效：切换密度时行高平滑过渡，整表高度一起收缩或舒展，不跳变、不闪白。\n- 交互：右上三个密度图标切换，搜索框即时筛选币种，两者互不打断。\n- 实现：按原作还原，币种数据为示例数据。",
    "collectionType": "设计概念"
  },
  {
    "id": "table-frozen",
    "title": "数据表格 · 固定列与批量操作",
    "category": "表格",
    "kind": "embed",
    "asset": "assets/cases/table-frozen/index.html",
    "animated": true,
    "author": "Gregory Muryn-Mukha",
    "source": "Dribbble",
    "url": "https://dribbble.com/shots/3779204-Basic-UX-tricks-for-big-data-tables-Part-2",
    "note": "大数据表格的固定列与批量操作复刻：横向滚动时关键列不丢，选中行后操作就近出现。\n- 动效：横向滚动时「状态」与「应用」两列吸附在左侧，其余列从其下穿过；勾选行后批量操作栏从表头下方展开，取消勾选即收起。\n- 交互：勾选、批量启用／暂停／删除、表头排序、列管理。\n- 实现：按原作还原，长表数据为示例数据。",
    "collectionType": "作者作品"
  },
  {
    "id": "quickview",
    "title": "数据表格 · 侧栏快速查看",
    "category": "抽屉",
    "kind": "embed",
    "asset": "assets/cases/quickview/index.html",
    "animated": true,
    "author": "Gregory Muryn-Mukha",
    "source": "Dribbble",
    "url": "https://dribbble.com/shots/3804579-Basic-UX-tricks-for-big-data-tables-Part-3",
    "note": "点击表格行、右侧滑出详情面板的快速查看模式：保留列表上下文，不做整页跳转。\n- 动效：行被选中后底色高亮，右侧面板自右滑入，表格整体压暗后退；关闭时反向退出，过程中列表位置不变。\n- 交互：点击行打开、Esc 或点击遮罩关闭。\n- 实现：按原作还原，面板内容与行数据一一对应。",
    "collectionType": "作者作品"
  },
  {
    "id": "swipe",
    "title": "Swipe to edit · 左滑编辑",
    "category": "列表",
    "kind": "embed",
    "asset": "assets/cases/swipe/index.html",
    "animated": true,
    "author": "Michal Langmajer",
    "source": "Dribbble",
    "url": "https://dribbble.com/shots/1445747-Swipe-to-edit-GIF",
    "note": "列表项左滑露出编辑与删除：移动端最常用的轻量管理手势。\n- 动效：按住向左拖，右侧操作区随位移渐显；松手超过阈值即吸附展开，不足阈值回弹复位。\n- 交互：一次只展开一项，滑动或点击其他项会收起当前项；删除后行收起并给出提示。\n- 实现：按原作还原，触摸与鼠标拖动共用同一套逻辑。",
    "collectionType": "作者作品"
  },
  {
    "id": "statistics-sidebar",
    "title": "Statistics Side Bar · 侧栏切换",
    "category": "列表",
    "kind": "embed",
    "asset": "assets/cases/statistics-sidebar/index.html",
    "animated": true,
    "author": "Hoang Nguyen",
    "source": "Dribbble",
    "url": "https://dribbble.com/shots/4783850-Statistics-Side-Bar",
    "note": "深色统计侧栏：切换时间范围，整块图表随之更新，适合放进仪表盘的右栏或详情页侧边。\n- 动效：切换全部／近 7 天／近 30 天时，周活跃柱体高度平滑过渡，效率环形图同步扫到新值，两组图共用一次切换动作。\n- 交互：分段选择器切换范围，选中态明确，切换后数值与图形同时到位。\n- 实现：按原作还原，数据为示例数据。",
    "collectionType": "作者作品"
  },
  {
    "id": "perspective-area",
    "title": "立体面积图 · 双系列趋势",
    "category": "3D图表",
    "kind": "embed",
    "asset": "assets/cases/perspective-area/index.html?v=4",
    "url": "assets/cases/perspective-area/index.html?v=4",
    "animated": true,
    "source": "用户参考截图",
    "collectionType": "交互原型",
    "caption": "根据参考图实现的可交互原型 · 示例数据",
    "note": "参考截图实现的立体面积图原型：蓝绿双系列沿同一透视网格铺开，用于趋势对比的空间化表达。\n- 动效：曲面以半透明多层叠出厚度，数据更新时从左向右生长；自动巡览沿时间轴平移，悬停时当前日期区间高亮。\n- 交互：悬停读数、点击锁定日期、图例开关系列（至少保留一组）、拖动视角与重置、更新示例数据，左右方向键逐日查看。\n- 相机：与柱状图共用环绕相机，绕图表中心旋转，镜头距离固定；拖动时不自动缩放、也不强制拉平，允许接近侧面的视角。\n- 实现：原生 SVG 绘制，不依赖外部 CDN；当前为本地交互原型，数据为示例数据。",
    "verifiedOn": "2026-11-12"
  },
  {
    "id": "perspective-bars",
    "title": "立体柱状图 · 双系列对比",
    "category": "3D图表",
    "kind": "embed",
    "asset": "assets/cases/perspective-bars/index.html?v=5",
    "url": "assets/cases/perspective-bars/index.html?v=5",
    "animated": true,
    "source": "用户参考截图",
    "collectionType": "交互原型",
    "caption": "根据参考图实现的可交互原型 · 示例数据",
    "note": "与面积图同源的立体柱状图：同日期内蓝绿双系列并排对比，柱体半透明、顶面提亮。\n- 动效：柱体从基线生长，切换数据时高度平滑过渡；默认视角基线水平，拖动时底座、坐标轴与柱体整体绕中心旋转。\n- 参数：柱宽较前一版增加约 19%，同日期柱间空隙与组间空隙保持不变；两组柱位于同一深度、底部对齐同一条水平线，透视投影做了基线校正。\n- 交互：悬停读数、点击锁定、图例开关、更新数据、拖动视角。\n- 相机：与面积图共用环绕相机，距离固定，不自动缩放或强制拉平，因此能转到接近侧面的角度。",
    "verifiedOn": "2026-11-12"
  },
  {
    "id": "echarts-line-race",
    "title": "国家收入 · 折线竞速",
    "category": "折线图",
    "kind": "embed",
    "asset": "assets/cases/echarts-gallery/line-race/index.html?v=20261202-preview-1",
    "url": "assets/cases/echarts-gallery/line-race/index.html?v=20261202-preview-1",
    "previewLayout": "component",
    "animated": true,
    "source": "Apache ECharts 官方示例",
    "collectionType": "官方开源案例",
    "caption": "十秒线条生长 · 末端标签避让 · 悬停逐年对照",
    "note": "Apache ECharts 官方 Line Race 原始示例。保留官方八个国家的历史样本数据、10 秒入场时间与末端标签布局；悬停按年份比较收入。这里展示的是官方示例动画，不是实时经济数据。 官方 TypeScript 源码与数据原文保存于本地，离线适配保留数据、时间轴和事件处理，展示层统一使用本站原有深蓝主题。",
    "provenance": "https://echarts.apache.org/examples/zh/editor.html?c=line-race",
    "verifiedOn": "2026-12-02",
    "sourceFile": "assets/cases/echarts-gallery/sources/line-race.ts",
    "sourceSha256": "b8f08098ee58494aa3bca663ddd997ebda8e3316b8f8e40f4d94177f8165fb19",
    "sourceUrl": "https://echarts.apache.org/examples/zh/editor.html?c=line-race"
  },
  {
    "id": "echarts-line-gradient",
    "title": "双向渐变 · 折线对照",
    "category": "折线图",
    "kind": "embed",
    "asset": "assets/cases/echarts-gallery/line-gradient/index.html?v=20261202-preview-1",
    "url": "assets/cases/echarts-gallery/line-gradient/index.html?v=20261202-preview-1",
    "previewLayout": "component",
    "animated": true,
    "source": "Apache ECharts 官方示例",
    "collectionType": "官方开源案例",
    "caption": "横轴 / 纵轴渐变映射 · 上下对照阅读",
    "note": "Apache ECharts 官方 Line Gradient 原始示例。同一组官方样本在上下两个坐标系展示，分别按数值和时间位置映射渐变；悬停查看对应数据。保留原示例的 visualMap 与双坐标系配置。 官方 TypeScript 源码与数据原文保存于本地，离线适配保留数据、时间轴和事件处理，展示层统一使用本站原有深蓝主题。",
    "provenance": "https://echarts.apache.org/examples/zh/editor.html?c=line-gradient",
    "verifiedOn": "2026-12-02",
    "sourceFile": "assets/cases/echarts-gallery/sources/line-gradient.ts",
    "sourceSha256": "93583793094f36ebc99f38e4fb83c5161e7c881c44f84e186f1f0253e05226e0",
    "sourceUrl": "https://echarts.apache.org/examples/zh/editor.html?c=line-gradient"
  },
  {
    "id": "echarts-bar-race",
    "title": "动态排序 · 横向柱状图",
    "category": "柱状图",
    "kind": "embed",
    "asset": "assets/cases/echarts-gallery/bar-race/index.html?v=20261202-preview-1",
    "url": "assets/cases/echarts-gallery/bar-race/index.html?v=20261202-preview-1",
    "previewLayout": "component",
    "animated": true,
    "source": "Apache ECharts 官方示例",
    "collectionType": "官方开源案例",
    "caption": "每 3 秒排序更新 · 数值动画 · 前三名追踪",
    "note": "Apache ECharts 官方 Bar Race 原始示例。保留原作者的随机演示数据生成逻辑、3 秒更新间隔、实时排序和数值滚动；只展示当前前三名，适合观察名次追赶与交换位置。数据为演示随机值。 官方 TypeScript 源码与数据原文保存于本地，离线适配保留数据、时间轴和事件处理，展示层统一使用本站原有深蓝主题。",
    "provenance": "https://echarts.apache.org/examples/zh/editor.html?c=bar-race",
    "verifiedOn": "2026-12-02",
    "sourceFile": "assets/cases/echarts-gallery/sources/bar-race.ts",
    "sourceSha256": "30046495c565fcd20d8cc3f75032747045f2419c769e2b23aa83c39a355f101e",
    "sourceUrl": "https://echarts.apache.org/examples/zh/editor.html?c=bar-race"
  },
  {
    "id": "echarts-bar-gradient",
    "title": "点击柱子 · 区域缩放",
    "category": "柱状图",
    "kind": "embed",
    "asset": "assets/cases/echarts-gallery/bar-gradient/index.html?v=20261202-preview-1",
    "url": "assets/cases/echarts-gallery/bar-gradient/index.html?v=20261202-preview-1",
    "previewLayout": "component",
    "animated": true,
    "source": "Apache ECharts 官方示例",
    "collectionType": "官方开源案例",
    "caption": "渐变柱体 · 背景轨道 · 点击与触屏缩放",
    "note": "Apache ECharts 官方渐变柱状图示例。保留蓝色渐变、背景柱轨道和 inside dataZoom；点击柱子缩放到附近区间，可用滚轮或触屏手势查看细节。标题、中文轴标签与数据均来自官方原例。 官方 TypeScript 源码与数据原文保存于本地，离线适配保留数据、时间轴和事件处理，展示层统一使用本站原有深蓝主题。",
    "provenance": "https://echarts.apache.org/examples/zh/editor.html?c=bar-gradient",
    "verifiedOn": "2026-12-02",
    "sourceFile": "assets/cases/echarts-gallery/sources/bar-gradient.ts",
    "sourceSha256": "d3b49e7e93e78f559fd0879de6c0cd0f252f7b6cd2659ba5e2a19e5df7f596ae",
    "sourceUrl": "https://echarts.apache.org/examples/zh/editor.html?c=bar-gradient"
  },
  {
    "id": "echarts-bubble-gradient",
    "title": "国家对照 · 渐变气泡图",
    "category": "散点图",
    "kind": "embed",
    "asset": "assets/cases/echarts-gallery/bubble-gradient/index.html?v=20261202-preview-1",
    "url": "assets/cases/echarts-gallery/bubble-gradient/index.html?v=20261202-preview-1",
    "previewLayout": "component",
    "animated": true,
    "source": "Apache ECharts 官方示例",
    "collectionType": "官方开源案例",
    "caption": "1990 / 2015 对照 · 气泡大小编码 · 悬停聚焦",
    "note": "Apache ECharts 官方 Bubble Chart 原始示例。官方国家样本的收入、预期寿命和人口分别映射横轴、纵轴及气泡大小；悬停显示国家名称并聚焦系列，图例切换两组年份。保留原始径向渐变与阴影。 官方 TypeScript 源码与数据原文保存于本地，离线适配保留数据、时间轴和事件处理，展示层统一使用本站原有深蓝主题。",
    "provenance": "https://echarts.apache.org/examples/zh/editor.html?c=bubble-gradient",
    "verifiedOn": "2026-12-02",
    "sourceFile": "assets/cases/echarts-gallery/sources/bubble-gradient.ts",
    "sourceSha256": "b195a926253d309c18d2d86f9b1f0c3be8528be1d2dea98ba15e60a4561b43d8",
    "sourceUrl": "https://echarts.apache.org/examples/zh/editor.html?c=bubble-gradient"
  },
  {
    "id": "echarts-scatter-effect",
    "title": "重点标记 · 涟漪散点",
    "category": "散点图",
    "kind": "embed",
    "asset": "assets/cases/echarts-gallery/scatter-effect/index.html?v=20261202-preview-1",
    "url": "assets/cases/echarts-gallery/scatter-effect/index.html?v=20261202-preview-1",
    "previewLayout": "component",
    "animated": true,
    "source": "Apache ECharts 官方示例",
    "collectionType": "官方开源案例",
    "caption": "持续涟漪标记 · 普通散点背景 · 入场动效",
    "note": "Apache ECharts 官方 Effect Scatter Chart 原始示例。两处重点样本持续向外发出涟漪，其余样本保持普通散点；可直接比较连续强调与静态数据背景的层次。样本数据和涟漪配置均保留官方原文。 官方 TypeScript 源码与数据原文保存于本地，离线适配保留数据、时间轴和事件处理，展示层统一使用本站原有深蓝主题。",
    "provenance": "https://echarts.apache.org/examples/zh/editor.html?c=scatter-effect",
    "verifiedOn": "2026-12-02",
    "sourceFile": "assets/cases/echarts-gallery/sources/scatter-effect.ts",
    "sourceSha256": "93de65bac66b797bf85919fb4475fa52e0299753dd70b0db6b3ead07358daf54",
    "sourceUrl": "https://echarts.apache.org/examples/zh/editor.html?c=scatter-effect"
  },
  {
    "id": "echarts-radar",
    "title": "预算与支出 · 雷达对照",
    "category": "其他",
    "kind": "embed",
    "asset": "assets/cases/echarts-gallery/radar/index.html?v=20261202-preview-1",
    "url": "assets/cases/echarts-gallery/radar/index.html?v=20261202-preview-1",
    "previewLayout": "component",
    "animated": true,
    "source": "Apache ECharts 官方示例",
    "collectionType": "官方开源案例",
    "caption": "多维雷达入场 · 图例显隐 · 轮廓对照",
    "note": "Apache ECharts 官方 Basic Radar Chart 原始示例。六个维度比较预算与实际支出，点击图例显隐对应系列；保留原作者的预算样本、指标上限和默认入场动画。 官方 TypeScript 源码与数据原文保存于本地，离线适配保留数据、时间轴和事件处理，展示层统一使用本站原有深蓝主题。",
    "provenance": "https://echarts.apache.org/examples/zh/editor.html?c=radar",
    "verifiedOn": "2026-12-02",
    "sourceFile": "assets/cases/echarts-gallery/sources/radar.ts",
    "sourceSha256": "103790b046a947b04fbd0827ad7e0a496ecdf1812ba232db23252c2fafd3d224",
    "sourceUrl": "https://echarts.apache.org/examples/zh/editor.html?c=radar"
  },
  {
    "id": "echarts-sankey-energy",
    "title": "能源流向 · 渐变桑基图",
    "category": "其他",
    "kind": "embed",
    "asset": "assets/cases/echarts-gallery/sankey-energy/index.html?v=20261202-preview-1",
    "url": "assets/cases/echarts-gallery/sankey-energy/index.html?v=20261202-preview-1",
    "previewLayout": "component",
    "animated": true,
    "source": "Apache ECharts 官方示例",
    "collectionType": "官方开源案例",
    "caption": "节点拖动 · 邻接高亮 · 渐变流向",
    "note": "Apache ECharts 官方 Gradient Edge 桑基图原始示例。使用官方 energy.json 节点与连线数据；悬停高亮相邻能源路径并显示流量，拖动节点调整布局。渐变连线与曲率均沿用原始配置。 官方 TypeScript 源码与数据原文保存于本地，离线适配保留数据、时间轴和事件处理，展示层统一使用本站原有深蓝主题。",
    "provenance": "https://echarts.apache.org/examples/zh/editor.html?c=sankey-energy",
    "verifiedOn": "2026-12-02",
    "sourceFile": "assets/cases/echarts-gallery/sources/sankey-energy.ts",
    "sourceSha256": "f90c66860ecc12f371414e29826260be5e2350c0de6ac361f042e3804bfeb8c2",
    "sourceUrl": "https://echarts.apache.org/examples/zh/editor.html?c=sankey-energy"
  },
  {
    "id": "antd-avatar-autosize",
    "title": "头像 · 字符自适应",
    "category": "头像",
    "kind": "embed",
    "asset": "assets/cases/content-collection/avatar.html?v=20261202-preview-1",
    "url": "assets/cases/content-collection/avatar.html?v=20261202-preview-1",
    "animated": true,
    "previewLayout": "component",
    "source": "Ant Design · 官方开源示例",
    "collectionType": "官方组件示例",
    "caption": "官方原始组件 · 本地运行 · MIT",
    "note": "切换字符与留白，头像文字自动缩放，保留官方交互逻辑。\n- 来源：Ant Design 4.24.16 官方仓库中的原始示例，使用匹配版本的 Ant Design 组件运行，未自行重写组件交互。\n- 接入：原始 Markdown 与 TSX 源码保存在 upstream/；演示逻辑原样保留，仅把远程图片替换成本地资源。外围页面增加中文操作提示与重置按钮。\n- 说明：这是开源组件示例，非商业项目录屏。",
    "provenance": "https://github.com/ant-design/ant-design/blob/4.24.16/components/avatar/demo/dynamic.md",
    "sourceUrl": "https://github.com/ant-design/ant-design/blob/4.24.16/components/avatar/demo/dynamic.md",
    "verifiedOn": "2026-12-02"
  },
  {
    "id": "antd-badge-dynamic",
    "title": "徽标 · 数字滚动与提示点",
    "category": "徽标",
    "kind": "embed",
    "asset": "assets/cases/content-collection/badge.html?v=20261202-preview-1",
    "url": "assets/cases/content-collection/badge.html?v=20261202-preview-1",
    "animated": true,
    "previewLayout": "component",
    "source": "Ant Design · 官方开源示例",
    "collectionType": "官方组件示例",
    "caption": "官方原始组件 · 本地运行 · MIT",
    "note": "数字增减、随机变化与红点开关；徽标数字采用组件原有滚动过渡。\n- 来源：Ant Design 4.24.16 官方仓库中的原始示例，使用匹配版本的 Ant Design 组件运行，未自行重写组件交互。\n- 接入：原始 Markdown 与 TSX 源码保存在 upstream/；演示逻辑原样保留，仅把远程图片替换成本地资源。外围页面增加中文操作提示与重置按钮。\n- 说明：这是开源组件示例，非商业项目录屏。",
    "provenance": "https://github.com/ant-design/ant-design/blob/4.24.16/components/badge/demo/change.md",
    "sourceUrl": "https://github.com/ant-design/ant-design/blob/4.24.16/components/badge/demo/change.md",
    "verifiedOn": "2026-12-02"
  },
  {
    "id": "antd-calendar-events",
    "title": "日历 · 通知事项与月年切换",
    "category": "日历",
    "kind": "embed",
    "asset": "assets/cases/content-collection/calendar.html?v=20261202-preview-1",
    "url": "assets/cases/content-collection/calendar.html?v=20261202-preview-1",
    "animated": true,
    "previewLayout": "component",
    "source": "Ant Design · 官方开源示例",
    "collectionType": "官方组件示例",
    "caption": "官方原始组件 · 本地运行 · MIT",
    "note": "原版通知事项日历，支持日期选择、年月下拉、年度视图和日期单元格事件。\n- 来源：Ant Design 4.24.16 官方仓库中的原始示例，使用匹配版本的 Ant Design 组件运行，未自行重写组件交互。\n- 接入：原始 Markdown 与 TSX 源码保存在 upstream/；演示逻辑原样保留，仅把远程图片替换成本地资源。外围页面增加中文操作提示与重置按钮。\n- 说明：这是开源组件示例，非商业项目录屏。",
    "provenance": "https://github.com/ant-design/ant-design/blob/4.24.16/components/calendar/demo/notice-calendar.md",
    "sourceUrl": "https://github.com/ant-design/ant-design/blob/4.24.16/components/calendar/demo/notice-calendar.md",
    "verifiedOn": "2026-12-02"
  },
  {
    "id": "antd-card-tabs",
    "title": "卡片 · 页签内容切换",
    "category": "卡片",
    "kind": "embed",
    "asset": "assets/cases/content-collection/card.html?v=20261202-preview-1",
    "url": "assets/cases/content-collection/card.html?v=20261202-preview-1",
    "animated": true,
    "previewLayout": "component",
    "source": "Ant Design · 官方开源示例",
    "collectionType": "官方组件示例",
    "caption": "官方原始组件 · 本地运行 · MIT",
    "note": "两组卡片内的页签切换，选中指示与正文同步更新。\n- 来源：Ant Design 4.24.16 官方仓库中的原始示例，使用匹配版本的 Ant Design 组件运行，未自行重写组件交互。\n- 接入：原始 Markdown 与 TSX 源码保存在 upstream/；演示逻辑原样保留，仅把远程图片替换成本地资源。外围页面增加中文操作提示与重置按钮。\n- 说明：这是开源组件示例，非商业项目录屏。",
    "provenance": "https://github.com/ant-design/ant-design/blob/4.24.16/components/card/demo/tabs.md",
    "sourceUrl": "https://github.com/ant-design/ant-design/blob/4.24.16/components/card/demo/tabs.md",
    "verifiedOn": "2026-12-02"
  },
  {
    "id": "antd-comment-editor",
    "title": "评论 · 回复编辑与提交反馈",
    "category": "评论",
    "kind": "embed",
    "asset": "assets/cases/content-collection/comment.html?v=20261202-preview-1",
    "url": "assets/cases/content-collection/comment.html?v=20261202-preview-1",
    "animated": true,
    "previewLayout": "component",
    "source": "Ant Design · 官方开源示例",
    "collectionType": "官方组件示例",
    "caption": "官方原始组件 · 本地运行 · MIT",
    "note": "编辑示例评论、模拟提交加载，再插入回复列表；仅在当前页面保存，不对外发送。\n- 来源：Ant Design 4.24.16 官方仓库中的原始示例，使用匹配版本的 Ant Design 组件运行，未自行重写组件交互。\n- 接入：原始 Markdown 与 TSX 源码保存在 upstream/；演示逻辑原样保留，仅把远程图片替换成本地资源。外围页面增加中文操作提示与重置按钮。\n- 说明：这是开源组件示例，非商业项目录屏。",
    "provenance": "https://github.com/ant-design/ant-design/blob/4.24.16/components/comment/demo/editor.md",
    "sourceUrl": "https://github.com/ant-design/ant-design/blob/4.24.16/components/comment/demo/editor.md",
    "verifiedOn": "2026-12-02"
  },
  {
    "id": "antd-descriptions-density",
    "title": "描述列表 · 信息密度切换",
    "category": "描述列表",
    "kind": "embed",
    "asset": "assets/cases/content-collection/descriptions.html?v=20261202-preview-1",
    "url": "assets/cases/content-collection/descriptions.html?v=20261202-preview-1",
    "animated": true,
    "previewLayout": "component",
    "source": "Ant Design · 官方开源示例",
    "collectionType": "官方组件示例",
    "caption": "官方原始组件 · 本地运行 · MIT",
    "note": "切换 default / middle / small，对照有边框和无边框详情字段的排版变化。\n- 来源：Ant Design 4.24.16 官方仓库中的原始示例，使用匹配版本的 Ant Design 组件运行，未自行重写组件交互。\n- 接入：原始 Markdown 与 TSX 源码保存在 upstream/；演示逻辑原样保留，仅把远程图片替换成本地资源。外围页面增加中文操作提示与重置按钮。\n- 说明：这是开源组件示例，非商业项目录屏。",
    "provenance": "https://github.com/ant-design/ant-design/blob/4.24.16/components/descriptions/demo/size.md",
    "sourceUrl": "https://github.com/ant-design/ant-design/blob/4.24.16/components/descriptions/demo/size.md",
    "verifiedOn": "2026-12-02"
  },
  {
    "id": "antd-image-preview",
    "title": "图片 · 多图预览与缩放",
    "category": "图片",
    "kind": "embed",
    "asset": "assets/cases/content-collection/image.html?v=20261202-preview-1",
    "url": "assets/cases/content-collection/image.html?v=20261202-preview-1",
    "animated": true,
    "previewLayout": "component",
    "source": "Ant Design · 官方开源示例",
    "collectionType": "官方组件示例",
    "caption": "官方原始组件 · 本地运行 · MIT",
    "note": "打开官方示例图片预览，切换图片、放大、缩小和旋转。\n- 来源：Ant Design 4.24.16 官方仓库中的原始示例，使用匹配版本的 Ant Design 组件运行，未自行重写组件交互。\n- 接入：原始 Markdown 与 TSX 源码保存在 upstream/；演示逻辑原样保留，仅把远程图片替换成本地资源。外围页面增加中文操作提示与重置按钮。\n- 说明：这是开源组件示例，非商业项目录屏。",
    "provenance": "https://github.com/ant-design/ant-design/blob/4.24.16/components/image/demo/preview-group.md",
    "sourceUrl": "https://github.com/ant-design/ant-design/blob/4.24.16/components/image/demo/preview-group.md",
    "verifiedOn": "2026-12-02"
  },
  {
    "id": "ant-empty-states",
    "title": "全局空状态切换 · Empty",
    "category": "空状态",
    "kind": "embed",
    "asset": "assets/cases/feedback-collection/index.html?v=20261202-preview-1#empty",
    "url": "https://ant.design/components/empty-cn/",
    "previewLayout": "component",
    "animated": true,
    "source": "Ant Design 6.7.2",
    "collectionType": "官方组件示例",
    "caption": "切换全局空状态 · 空下拉 / 表格 / 穿梭框",
    "note": "Ant Design 官方全局空状态示例。切换 customize 开关，可观察空的 Select、TreeSelect、Cascader、Transfer 和 Table 如何共用同一占位状态。原始示例 TSX 随案例保存；只增加中文操作提示与中文 locale，组件及交互沿用官方实现。",
    "provenance": "https://github.com/ant-design/ant-design/blob/6.7.2/components/empty/demo/config-provider.tsx",
    "verifiedOn": "2026-12-02",
    "sourceUrl": "https://github.com/ant-design/ant-design/blob/6.7.2/components/empty/demo/config-provider.tsx"
  },
  {
    "id": "ant-popover-triggers",
    "title": "气泡卡片 · 三种触发方式",
    "category": "气泡卡片",
    "kind": "embed",
    "asset": "assets/cases/feedback-collection/index.html?v=20261202-preview-1#popover",
    "url": "https://ant.design/components/popover-cn/",
    "previewLayout": "component",
    "animated": true,
    "source": "Ant Design 6.7.2",
    "collectionType": "官方组件示例",
    "caption": "悬停 / 聚焦 / 点击 · 浮层进出场",
    "note": "Ant Design 官方 Popover 三种触发方式示例。三个入口分别使用 hover、focus、click，展示浮层就近定位、淡入缩放和收起。原始演示源码保持不变，依赖已本地打包。",
    "provenance": "https://github.com/ant-design/ant-design/blob/6.7.2/components/popover/demo/triggerType.tsx",
    "verifiedOn": "2026-12-02",
    "sourceUrl": "https://github.com/ant-design/ant-design/blob/6.7.2/components/popover/demo/triggerType.tsx"
  },
  {
    "id": "ant-menu-collapse",
    "title": "折叠侧边导航 · Menu",
    "category": "导航",
    "kind": "embed",
    "asset": "assets/cases/feedback-collection/index.html?v=20261202-preview-1#menu",
    "url": "https://ant.design/components/menu-cn/",
    "previewLayout": "component",
    "animated": true,
    "source": "Ant Design 6.7.2",
    "collectionType": "官方组件示例",
    "caption": "侧栏收起展开 · 子菜单浮层",
    "note": "Ant Design 官方可折叠菜单示例。展开时显示多级侧栏，收起后保留图标并以浮层展开子菜单。包含官方菜单宽度、选中和子级开合行为，保留原示例数据与结构。",
    "provenance": "https://github.com/ant-design/ant-design/blob/6.7.2/components/menu/demo/inline-collapsed.tsx",
    "verifiedOn": "2026-12-02",
    "sourceUrl": "https://github.com/ant-design/ant-design/blob/6.7.2/components/menu/demo/inline-collapsed.tsx"
  },
  {
    "id": "ant-editable-tabs",
    "title": "可增删卡片标签 · Tabs",
    "category": "导航",
    "kind": "embed",
    "asset": "assets/cases/feedback-collection/index.html?v=20261202-preview-1#tabs",
    "url": "https://ant.design/components/tabs-cn/",
    "previewLayout": "component",
    "animated": true,
    "source": "Ant Design 6.7.2",
    "collectionType": "官方组件示例",
    "caption": "标签切换 · 新增 / 关闭 · 选中跟随",
    "note": "Ant Design 官方 editable-card 标签页示例。支持新增标签、关闭标签和切换；关闭当前标签后按官方逻辑选择相邻项。保留原始源代码和默认标签数据。",
    "provenance": "https://github.com/ant-design/ant-design/blob/6.7.2/components/tabs/demo/editable-card.tsx",
    "verifiedOn": "2026-12-02",
    "sourceUrl": "https://github.com/ant-design/ant-design/blob/6.7.2/components/tabs/demo/editable-card.tsx"
  },
  {
    "id": "ant-notification-progress",
    "title": "通知倒计时 · 悬停暂停",
    "category": "状态反馈",
    "kind": "embed",
    "asset": "assets/cases/feedback-collection/index.html?v=20261202-preview-1#notification",
    "url": "https://ant.design/components/notification-cn/",
    "previewLayout": "component",
    "animated": true,
    "source": "Ant Design 6.7.2",
    "collectionType": "官方组件示例",
    "caption": "通知入场 · 倒计时进度 · 悬停暂停对照",
    "note": "Ant Design 官方带进度条通知示例。两个按钮用于对照悬停暂停与不暂停的倒计时，通知会按官方时间和退出动画消失。采用官方 useNotification 和原始示例源码。",
    "provenance": "https://github.com/ant-design/ant-design/blob/6.7.2/components/notification/demo/show-with-progress.tsx",
    "verifiedOn": "2026-12-02",
    "sourceUrl": "https://github.com/ant-design/ant-design/blob/6.7.2/components/notification/demo/show-with-progress.tsx"
  },
  {
    "id": "ant-message-sequence",
    "title": "异步操作 · 顺序消息",
    "category": "状态反馈",
    "kind": "embed",
    "asset": "assets/cases/feedback-collection/index.html?v=20261202-preview-1#message",
    "url": "https://ant.design/components/message-cn/",
    "previewLayout": "component",
    "animated": true,
    "source": "Ant Design 6.7.2",
    "collectionType": "官方组件示例",
    "caption": "处理中 → 完成 → 信息 · 消息顺序接续",
    "note": "Ant Design 官方 Promise 接口消息示例。点击后先显示 2.5 秒处理中状态，再依次显示成功和信息提示；各阶段使用组件原生的进入、退出和进度衔接。提示内容为官方演示文本。",
    "provenance": "https://github.com/ant-design/ant-design/blob/6.7.2/components/message/demo/thenable.tsx",
    "verifiedOn": "2026-12-02",
    "sourceUrl": "https://github.com/ant-design/ant-design/blob/6.7.2/components/message/demo/thenable.tsx"
  },
  {
    "id": "ant-tour-guide",
    "title": "聚光式分步引导 · Tour",
    "category": "交互",
    "kind": "embed",
    "asset": "assets/cases/feedback-collection/index.html?v=20261202-preview-1#tour",
    "url": "https://ant.design/components/tour-cn/",
    "previewLayout": "component",
    "animated": true,
    "source": "Ant Design 6.7.2",
    "collectionType": "官方组件示例",
    "caption": "遮罩聚光 · 多步定位 · 上一步 / 下一步",
    "note": "Ant Design 官方 Tour 基础示例。点击 Begin Tour，高亮区域会依次定位到 Upload、Save 和更多操作，显示步骤浮层与遮罩。保留官方代码，仅将原示例封面图片转为本地路径，中文 locale 提供步骤按钮文案。",
    "provenance": "https://github.com/ant-design/ant-design/blob/6.7.2/components/tour/demo/basic.tsx",
    "verifiedOn": "2026-12-02",
    "sourceUrl": "https://github.com/ant-design/ant-design/blob/6.7.2/components/tour/demo/basic.tsx"
  },
  {
    "id": "sticky-top",
    "title": "吸顶悬浮 · Sticky Header",
    "category": "交互",
    "kind": "embed",
    "asset": "assets/cases/sticky-navigation/index.html?position=top&v=20261202-sticky-2",
    "url": "assets/cases/sticky-navigation/index.html?position=top&v=20261202-sticky-2",
    "previewLayout": "component",
    "animated": true,
    "source": "本站本地交互案例 · Card Nav 样式参考",
    "collectionType": "本地交互案例",
    "caption": "滚动吸顶 · 等宽悬浮 · 菜单展开 · 页内定位",
    "note": "按本站 Card Nav 的近黑画布、深灰紫玻璃导航、18px 圆角与浅色按钮制作的本地吸顶案例。\n- 交互：在预览内向下滚动，导航从原位吸附到顶部并保持与正文等宽；回到开头恢复原位。\n- 操作：Menu 向下展开，可跳转 About、Projects、Contact；Get started 展示本地反馈，回到开头可重置滚动。\n- 实现：CSS sticky 与原生 JavaScript，独立滚动容器、阅读进度和减少动态效果适配。样式参考 Card Nav，不是 React Bits 官方吸顶组件。",
    "provenance": "本地制作；视觉参考本站 Card Nav 案例",
    "verifiedOn": "2026-12-02"
  },
  {
    "id": "sticky-bottom",
    "title": "吸底悬浮 · Floating Dock",
    "category": "交互",
    "kind": "embed",
    "asset": "assets/cases/sticky-navigation/index.html?position=bottom&v=20261202-sticky-2",
    "url": "assets/cases/sticky-navigation/index.html?position=bottom&v=20261202-sticky-2",
    "previewLayout": "component",
    "animated": true,
    "source": "本站本地交互案例 · Card Nav 样式参考",
    "collectionType": "本地交互案例",
    "caption": "底部常驻悬浮 · 向上展开 · 页内定位 · 阅读进度",
    "note": "与吸顶案例成对的本地底部悬浮导航，配色、玻璃底、圆角与按钮沿用本站 Card Nav。\n- 交互：导航固定于预览视口底部，滚动浏览内容时始终可见；页面尾部保留空间，避免挡住内容。\n- 操作：Menu 向上展开，可跳转 About、Projects、Contact；Get started 展示本地反馈，回到开头可重置滚动。\n- 实现：iframe 内固定定位与原生 JavaScript，附阅读进度、键盘关闭与减少动态效果适配。样式参考 Card Nav，不是 React Bits 官方吸底组件。",
    "provenance": "本地制作；视觉参考本站 Card Nav 案例",
    "verifiedOn": "2026-12-02"
  },
  {
    "id": "datav-construction-official",
    "title": "施工养护综合数据 · DataV 整页示例",
    "category": "可视化",
    "kind": "embed",
    "asset": "assets/cases/datav-construction/index.html?v=1",
    "url": "assets/cases/datav-construction/index.html?v=1",
    "previewLayout": "dashboard",
    "animated": true,
    "source": "DataV-Team 官方开源演示",
    "collectionType": "官方整页示例",
    "caption": "数值翻动 · 排名轮播 · 玫瑰图 · 水位图 · 滚动表格",
    "note": "DataV-Team 官方施工养护数据大屏的完整开源示例，保留原有页面布局、图表组件、轮播和原始样本数据。\n- 动效：数值翻动、排名看板、玫瑰图、水位图和滚动表格在同一大屏联动展示。\n- 来源：官方文档仓库 demo/construction-data 的原始 Vue 文件，原文与 MIT 许可随案例保存。\n- 适配：只将外层全屏容器适配为 1920×1080 画布等比放入当前预览，原示例组件未重绘；依赖和背景均在本地。\n- 说明：这是官方开源演示，使用样本数据，不代表真实项目的实时经营数据。",
    "provenance": "https://github.com/DataV-Team/datav.jiaminghi.com/tree/master/demo/construction-data",
    "verifiedOn": "2026-12-02",
    "sourceUrl": "https://github.com/DataV-Team/datav.jiaminghi.com/tree/master/demo/construction-data"
  }
];

function inferCategory(item){
  if(item.category==='联动卡片')return '折叠面板';
  if(taxonomy[item.category])return item.category;
  const aliases={'轮播图':'图片轮播','数据翻页':'数值显示','滑动菜单':'列表','联动卡片':'折叠面板'};
  const legacy=aliases[item.subcategory]||item.subcategory;
  if(taxonomy[legacy])return legacy;
  if(item.demo==='numbers')return '数值显示';
  if(item.demo==='density'||item.data==='表格 / 列表')return '表格';
  if(item.data==='地图 / 空间')return '地图';
  if(item.interaction==='轮播切换')return '图片轮播';
  if(item.demo==='chart'||item.data==='图表 / 指标')return '折线图';
  if(item.demo==='quickview'||item.interaction==='展开收起')return '抽屉';
  if(['tabs','sidebar'].includes(item.demo)||item.interaction==='导航切换')return '导航';
  return item.category==='移动端'?'列表':item.category==='可视化大屏'?'饼图':'卡片';
}
const storedCustom=readStore('motion-custom',[]);
const custom=(Array.isArray(storedCustom)?storedCustom:[]).filter(x=>x&&typeof x.id==='string'&&/^https?:\/\//i.test(x.url||'')).map(x=>{const {subcategory,...record}=x;return {...record,category:inferCategory(x),kind:'link'}});
const items=[...seed,...custom];
const storedFavorites=readStore('motion-favorites',[]);
let favorites=new Set((Array.isArray(storedFavorites)?storedFavorites:[]).filter(id=>items.some(x=>x.id===id)));
let activeDetail=null;
function readRoute(){
  const params=new URLSearchParams(location.hash.slice(1));
  const itemId=params.get('example')||'';
  const item=items.find(entry=>entry.id===itemId);
  if(item)return {category:item.category,itemId:item.id};
  const category=params.get('category')==='联动卡片'?'折叠面板':params.get('category');
  if(taxonomy[category])return {category,itemId:''};
  if(params.get('type'))return {category:inferCategory({category,subcategory:params.get('type')}),itemId:''};
  return {category:'饼图',itemId:'double-ring-carousel'};
}
const state={...readRoute(),search:'',favoritesOnly:false,playing:!matchMedia('(prefers-reduced-motion: reduce)').matches};
const expandedGroups=new Set([categoryGroup(state.category)]);
const expandedSubgroups=new Set([categoryParent(state.category)]);
function matchesScope(item){const query=state.search.trim().toLowerCase();return (!state.favoritesOnly||favorites.has(item.id))&&(!query||[item.title,item.category,categoryGroup(item.category),categoryParent(item.category),taxonomy[item.category]?.english,item.source,item.note].join(' ').toLowerCase().includes(query));}
function renderNavigation(scoped){
  const filtering=state.search.trim()||state.favoritesOnly;
  const categoryButton=category=>{
    const amount=scoped.filter(item=>item.category===category).length;
    if(filtering&&!amount)return '';
    const active=category===state.category;
    return `<button class="category-link ${active?'active':''}" data-category="${category}" ${active?'aria-current="page"':''}><span>${category} <span class="category-english">${taxonomy[category].english}</span></span><small>${amount}</small></button>`;
  };
  $('#category-tree').innerHTML=navigationGroups.map(group=>{
    const count=scoped.filter(item=>groupLeaves(group).includes(item.category)).length;
    if(filtering&&!count)return '';
    const children=group.children.map(category=>{
      if(!navigationSubgroups[category])return categoryButton(category);
      const leaves=navigationSubgroups[category],amount=scoped.filter(item=>leaves.includes(item.category)).length;
      if(filtering&&!amount)return '';
      return `<details class="nav-subgroup" data-subgroup="${category}" ${filtering||expandedSubgroups.has(category)?'open':''}><summary>${icon('right')}<span>${category}</span><small>${amount}</small></summary><div class="nav-grandchildren">${leaves.map(categoryButton).join('')}</div></details>`;
    }).join('');
    return `<details class="nav-group" data-group="${group.name}" ${filtering||expandedGroups.has(group.name)?'open':''}><summary>${icon('right')}<span>${group.name}</span><small>${count}</small></summary><div class="nav-children">${children||'<p class="nav-empty">暂无二级分类</p>'}</div></details>`;
  }).join('')||'<p class="nav-empty">暂无匹配分类</p>';
  $$('.nav-group').forEach(group=>group.addEventListener('toggle',()=>{if(group.open)expandedGroups.add(group.dataset.group);else expandedGroups.delete(group.dataset.group)}));
  $$('.nav-subgroup').forEach(group=>group.addEventListener('toggle',()=>{if(group.open)expandedSubgroups.add(group.dataset.subgroup);else expandedSubgroups.delete(group.dataset.subgroup)}));
  $('#collection-count').textContent=`${items.length} 个案例`;
  $('#favorites-only').setAttribute('aria-pressed',state.favoritesOnly);
}
function render(){
  const scoped=items.filter(matchesScope);
  let variants=scoped.filter(item=>item.category===state.category);
  if(!variants.length&&scoped.length&&(state.search.trim()||state.favoritesOnly)){const first=scoped[0];state.category=first.category;state.itemId=first.id;variants=scoped.filter(item=>item.category===state.category);}
  const current=variants.find(item=>item.id===state.itemId)||variants[0];
  state.itemId=current?.id||'';activeDetail=current||null;
  expandedGroups.add(categoryGroup(state.category));
  expandedSubgroups.add(categoryParent(state.category));
  renderNavigation(scoped);
  const config=taxonomy[state.category];
  $('#breadcrumb-title').textContent=[categoryGroup(state.category),categoryParent(state.category)].filter(Boolean).join(' / ');
  $('#page-title').innerHTML=`${escapeHTML(state.category)} <span class="title-english">${config.english}</span>`;
  $('#page-description').textContent=config.description;
  $('#example-count').textContent=`${variants.length} 个案例`;
  $('#example-tabs').innerHTML=variants.map(item=>`<button class="example-tab ${current?.id===item.id?'active':''}" data-example="${escapeHTML(item.id)}" aria-pressed="${current?.id===item.id}">${escapeHTML(item.title)}</button>`).join('');
  $('#example-section').hidden=!current;$('#empty-state').hidden=!!current;$('#detail-content').hidden=!current;
  const filtering=state.search.trim()||state.favoritesOnly;
  $('#empty-state h2').textContent=filtering?'没有匹配的案例':`还没有${state.category}案例`;
  $('#empty-state p').textContent=filtering?'试试其他关键词，或查看全部收藏。':'可以通过「添加收藏」保存这一类的参考链接。';
  $('#empty-reset').textContent=filtering?'清除筛选':'查看饼图案例';
  if(current)renderPreview(current);else $('#detail-content').innerHTML='';
  const params=new URLSearchParams({category:state.category});
  if(current)params.set('example',state.itemId);
  history.replaceState(null,'','#'+params.toString());
}
function noteLine(text){
  return escapeHTML(text).replace(/^([^：:]{2,12})([：:])/, '<b>$1</b>$2');
}
function caseNote(note){
  const lines=String(note||'已保存的实际案例链接。').split('\n').map(line=>line.trim()).filter(Boolean);
  let html='';const list=[];
  const flush=()=>{if(list.length){html+=`<ul>${list.map(line=>`<li>${noteLine(line)}</li>`).join('')}</ul>`;list.length=0;}};
  lines.forEach(line=>{
    if(line.startsWith('- ')){list.push(line.slice(2).trim());}
    else{flush();html+=`<p>${noteLine(line)}</p>`;}
  });
  flush();
  return `<div class="note-body">${html}</div>`;
}
function previewMarkup(item){
  if(item.kind==='embed')return `<iframe class="case-embed" src="${escapeHTML(item.asset)}" title="${escapeHTML(item.title)}效果预览" sandbox="allow-scripts${item.allowDownloads?' allow-downloads':''}${item.allowSameOrigin?' allow-same-origin':''}" loading="eager"></iframe>`;
  if(item.kind==='video')return `<video class="case-media" src="${escapeHTML(item.asset)}" ${item.poster?`poster="${escapeHTML(item.poster)}"`:''} controls loop muted playsinline ${state.playing?'autoplay':''} preload="metadata" aria-label="${escapeHTML(item.title)}原作品视频"></video>`;
  if(item.asset){const source=item.animated&&!state.playing?item.poster:item.asset;return `<img class="case-media ${item.portrait?'portrait':''}" src="${escapeHTML(source||item.asset)}" ${item.animated?`data-motion="${escapeHTML(item.asset)}" data-poster="${escapeHTML(item.poster)}"`:''} alt="${escapeHTML(item.title)}${item.animated?'原始动图':'原作静态封面'}">`;}
  return `<div class="source-bookmark"><span>来源链接</span><h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(new URL(item.url).hostname)}</p><a class="secondary-button" href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer">查看原始案例 ${icon('external')}</a></div>`;
}
function renderPreview(item){
  const format=item.kind==='embed'?'本地效果':item.kind==='video'?'原作品视频':item.kind==='image'?'静态封面':item.kind==='media'?(item.asset.endsWith('.gif')?'原始 GIF':'动态 WebP'):'来源链接';
  const author=item.author?` · ${escapeHTML(item.author)}`:'';
  const caption=item.caption||(item.kind==='embed'?'本地可交互复刻 · 示例数据':item.kind==='image'?'静态封面，完整动效请查看原始作品。':item.kind==='video'?'原作者作品视频':item.kind==='media'?item.source==='分享.pptx'?'PPTX 中的原始动图':'原作者公开的动图素材':'已收藏的案例来源链接');
  $('#detail-content').innerHTML=`<section class="preview-section" aria-label="${escapeHTML(item.title)}"><div class="preview-toolbar"><div><strong>案例预览</strong><span class="format-label">${format}</span></div><div class="preview-actions"><button class="text-button" id="autoplay" aria-pressed="${state.playing}" ${!item.animated||item.kind==='embed'?'hidden':''}>${icon(state.playing?'pause':'play')}${state.playing?'暂停':'播放'}</button><button class="text-button ${favorites.has(item.id)?'saved':''}" id="detail-favorite" aria-pressed="${favorites.has(item.id)}">${icon('heart')}${favorites.has(item.id)?'已喜欢':'喜欢'}</button></div></div><div class="preview-frame"><div class="detail-stage ${item.kind==='embed'?'embedded-stage':''} ${item.previewLayout==='website'?'website-stage':''} ${item.previewLayout==='dashboard'?'dashboard-stage':''} ${item.previewLayout==='report-home'?'report-home-stage':''} ${['component','stack','icons','original','original-portrait','banner'].includes(item.previewLayout)?item.previewLayout+'-stage':''}" id="detail-stage">${previewMarkup(item)}</div><div class="case-caption"><span>${caption}</span>${item.url?`<a href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer">${String(item.url).startsWith('assets/')?'打开完整效果':'查看原始作品'} ${icon('external')}</a>`:''}</div></div></section><section class="notes"><h2>案例说明</h2>${caseNote(item.note)}<div class="source-row"><span>来源：${escapeHTML(item.source)}${item.slide?` · 第 ${item.slide} 页`:''}${author}</span><span class="source-meta">${/^https?:\/\//.test(item.sourceUrl||'')?`<a href="${escapeHTML(item.sourceUrl)}" target="_blank" rel="noopener noreferrer">查看来源 ↗</a>`:''}<span class="case-type">${escapeHTML(item.collectionType||'链接收藏')}</span></span></div></section>`;
  $('#detail-favorite').onclick=()=>toggleFavorite(item.id);
  $('#autoplay').onclick=()=>{state.playing=!state.playing;updatePlaying($('#detail-stage'),state.playing);syncPlaybackButton()};
  const video=$('#detail-stage video');
  if(video){video.addEventListener('play',()=>{state.playing=true;syncPlaybackButton()});video.addEventListener('pause',()=>{state.playing=false;syncPlaybackButton()});}
}
function updatePlaying(root,playing){root.querySelectorAll('[data-motion]').forEach(image=>image.src=playing?image.dataset.motion:image.dataset.poster);const video=root.querySelector('video');if(video){if(playing)video.play().catch(()=>{state.playing=false;syncPlaybackButton()});else video.pause();}}
function syncPlaybackButton(){const button=$('#autoplay');if(!button)return;button.setAttribute('aria-pressed',state.playing);button.innerHTML=icon(state.playing?'pause':'play')+(state.playing?'暂停':'播放');}
function toggleFavorite(id){const next=new Set(favorites);if(next.has(id))next.delete(id);else next.add(id);if(!saveStore('motion-favorites',[...next]))return;favorites=next;if(state.favoritesOnly){render();return;}const button=$('#detail-favorite');button.classList.toggle('saved',favorites.has(id));button.setAttribute('aria-pressed',favorites.has(id));button.innerHTML=icon('heart')+(favorites.has(id)?'已喜欢':'喜欢');}
function toast(message){$('#toast').textContent=message;$('#toast').classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>$('#toast').classList.remove('show'),2200);}
function renderCategoryOptions(){$('#add-category').innerHTML=navigationGroups.map(group=>`<optgroup label="${group.name}">${groupLeaves(group).map(name=>`<option value="${name}">${categoryParent(name)?categoryParent(name)+' / ':''}${name} ${taxonomy[name].english}</option>`).join('')}</optgroup>`).join('');}
$('#category-tree').addEventListener('click',event=>{const target=event.target.closest('[data-category]');if(!target)return;state.category=target.dataset.category;state.itemId='';render();$('#sidebar').classList.remove('show');$('#mobile-menu').setAttribute('aria-expanded','false');});
$('#example-tabs').addEventListener('click',event=>{const target=event.target.closest('[data-example]');if(target){state.itemId=target.dataset.example;render()}});
$('#search').addEventListener('input',event=>{state.search=event.target.value;render()});
$('#favorites-only').onclick=()=>{state.favoritesOnly=!state.favoritesOnly;render()};
$('#empty-reset').onclick=()=>{const filtering=state.search.trim()||state.favoritesOnly;state.search='';state.favoritesOnly=false;$('#search').value='';if(!filtering){state.category='饼图';state.itemId='double-ring-carousel';}render()};
$('#mobile-menu').onclick=()=>{const open=$('#sidebar').classList.toggle('show');$('#mobile-menu').setAttribute('aria-expanded',open)};
$('#add-open').onclick=()=>{$('#add-category').value=state.category;$('#add-dialog').showModal()};
$('#add-close').onclick=$('#add-cancel').onclick=()=>$('#add-dialog').close();
$('#add-dialog').addEventListener('click',event=>{if(event.target!==event.currentTarget)return;const rect=event.currentTarget.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)event.currentTarget.close()});
$('#add-form').onsubmit=event=>{event.preventDefault();const form=new FormData(event.target);let url;try{url=new URL(form.get('url'));if(!['https:','http:'].includes(url.protocol))throw new Error()}catch{toast('请输入有效的 http 或 https 链接');return;}const title=String(form.get('title')).trim();const category=form.get('category');if(!title||!taxonomy[category])return;const record={id:'saved-'+Date.now(),title,url:url.href,category,interaction:'案例收藏',data:category,note:String(form.get('note')),kind:'link',source:'我的收藏',createdAt:new Date().toISOString()};if(!saveStore('motion-custom',[...custom,record]))return;custom.push(record);items.push(record);Object.assign(state,{category,itemId:record.id,search:'',favoritesOnly:false});$('#search').value='';$('#add-dialog').close();event.target.reset();render();toast('已添加收藏');};
window.addEventListener('hashchange',()=>{Object.assign(state,readRoute(),{search:'',favoritesOnly:false});$('#search').value='';render()});
document.addEventListener('keydown',event=>{const editing=['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName);if(event.key==='/'&&!editing&&!$('#add-dialog').open){event.preventDefault();$('#search').focus()}if(event.key==='Escape'){$('#sidebar').classList.remove('show');$('#mobile-menu').setAttribute('aria-expanded','false')}});
hydrateIcons();renderCategoryOptions();render();
