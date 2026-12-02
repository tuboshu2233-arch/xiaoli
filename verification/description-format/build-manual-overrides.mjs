import fs from 'node:fs';
import path from 'node:path';
const root=path.resolve(import.meta.dirname,'../..');
const app=fs.readFileSync(path.join(root,'app.js'),'utf8');
const start=app.indexOf('const seed=')+'const seed='.length;
const seed=JSON.parse(app.slice(start,app.indexOf('\n];',start)+2));
const items=Object.fromEntries(seed.map(item=>[item.id,item]));
for(const folder of ['portfolio-orbit','portfolio-depth','portfolio-book'])for(const item of JSON.parse(fs.readFileSync(path.join(root,'assets/cases',folder,'catalog.json'),'utf8')))items[item.id]=item;
const output={};
const labels={effect:'动效',interaction:'交互',keys:'按键',params:'参数',implementation:'实现',source:'来源',notes:'注意',demonstration:'演示'};
function set(id,summary,content){
  output[id]={summary,sections:Object.entries(content).filter(([,text])=>text).map(([key,text])=>({label:labels[key]||key,text}))};
}
function structured(id){
  const lines=items[id].note.split(/\n+/).filter(Boolean);
  return {summary:lines[0].replace(/^简介[：:]\s*/,''),sections:lines.slice(1).map(line=>{const match=line.match(/^- ([^：]+)：(.*)$/);return {label:match[1],text:match[2]};})};
}
const echartImplementation='官方 TypeScript 源码与数据原文保存于本地，离线适配保留数据、时间轴和事件处理，展示层统一使用本站原有深蓝主题。';
set('echarts-line-race','Apache ECharts 官方 Line Race 原始示例，以八个国家的历史收入样本呈现折线竞速。',{
  effect:'保留官方八个国家的历史样本数据、10 秒入场时间与末端标签布局。',
  interaction:'悬停按年份比较收入。',implementation:echartImplementation,notes:'这里展示的是官方示例动画，不是实时经济数据。'
});
set('echarts-line-gradient','Apache ECharts 官方 Line Gradient 原始示例，在上下两个坐标系中对照同一组样本的渐变映射。',{
  effect:'同一组官方样本在上下两个坐标系展示，分别按数值和时间位置映射渐变。',interaction:'悬停查看对应数据。',implementation:'保留原示例的 visualMap 与双坐标系配置。 '+echartImplementation
});
set('echarts-bar-race','Apache ECharts 官方 Bar Race 原始示例，以演示随机值观察前三名的追赶与名次交换。',{
  effect:'保留原作者的随机演示数据生成逻辑、3 秒更新间隔、实时排序和数值滚动；只展示当前前三名，适合观察名次追赶与交换位置。',implementation:echartImplementation,notes:'数据为演示随机值。'
});
set('echarts-bar-gradient','Apache ECharts 官方渐变柱状图示例，结合背景轨道与区间缩放查看柱状数据。',{
  effect:'保留蓝色渐变、背景柱轨道。',interaction:'点击柱子缩放到附近区间，可用滚轮或触屏手势查看细节。',implementation:'保留 inside dataZoom；标题、中文轴标签与数据均来自官方原例。 '+echartImplementation
});
set('echarts-bubble-gradient','Apache ECharts 官方 Bubble Chart 原始示例，用收入、预期寿命和人口对照国家样本。',{
  effect:'收入、预期寿命和人口分别映射横轴、纵轴及气泡大小；保留原始径向渐变与阴影。',interaction:'悬停显示国家名称并聚焦系列，图例切换两组年份（1990 / 2015）。',implementation:'使用官方国家样本。 '+echartImplementation
});
set('echarts-scatter-effect','Apache ECharts 官方 Effect Scatter Chart 原始示例，对照连续强调的重点样本与静态散点背景。',{
  effect:'两处重点样本持续向外发出涟漪，其余样本保持普通散点；可直接比较连续强调与静态数据背景的层次。',implementation:'样本数据和涟漪配置均保留官方原文。 '+echartImplementation
});
set('echarts-radar','Apache ECharts 官方 Basic Radar Chart 原始示例，以六个维度比较预算与实际支出。',{
  effect:'保留原作者的预算样本、指标上限和默认入场动画。',interaction:'点击图例显隐对应系列，比较预算与实际支出的轮廓。',implementation:echartImplementation
});
set('echarts-sankey-energy','Apache ECharts 官方 Gradient Edge 桑基图原始示例，呈现能源节点之间的流向与流量。',{
  effect:'渐变连线与曲率均沿用原始配置。',interaction:'悬停高亮相邻能源路径并显示流量，拖动节点调整布局。',implementation:'使用官方 energy.json 节点与连线数据。 '+echartImplementation
});

set('ant-empty-states','Ant Design 官方全局空状态示例，对照多个空组件如何共用一套占位状态。',{
  interaction:'切换 customize 开关，可观察空的 Select、TreeSelect、Cascader、Transfer 和 Table 如何共用同一占位状态。',implementation:'原始示例 TSX 随案例保存；只增加中文操作提示与中文 locale，组件及交互沿用官方实现。'
});
set('ant-popover-triggers','Ant Design 官方 Popover 三种触发方式示例，对照悬停、聚焦与点击入口。',{
  effect:'浮层就近定位，进入时淡入缩放，离开时收起。',interaction:'三个入口分别使用 hover、focus、click。',implementation:'原始演示源码保持不变，依赖已本地打包。'
});
set('ant-menu-collapse','Ant Design 官方可折叠菜单示例，比较展开侧栏和图标式收起状态。',{
  effect:'展开时显示多级侧栏，收起后保留图标并以浮层展开子菜单。',interaction:'切换侧栏收起与展开，选择菜单并开合子级。',implementation:'包含官方菜单宽度、选中和子级开合行为，保留原示例数据与结构。'
});
set('ant-editable-tabs','Ant Design 官方 editable-card 标签页示例，在卡片页签中新增、关闭和切换内容。',{
  effect:'标签选中态与内容同步切换；关闭当前标签后按官方逻辑选择相邻项。',interaction:'支持新增标签、关闭标签和切换。',implementation:'保留原始源代码和默认标签数据。'
});
set('ant-notification-progress','Ant Design 官方带进度条通知示例，对照悬停是否暂停倒计时。',{
  effect:'通知进场后显示倒计时进度，会按官方时间和退出动画消失。',interaction:'两个按钮用于对照悬停暂停与不暂停的倒计时。',implementation:'采用官方 useNotification 和原始示例源码。'
});
set('ant-message-sequence','Ant Design 官方 Promise 接口消息示例，顺序呈现处理、成功和信息提示。',{
  effect:'先显示 2.5 秒处理中状态，再依次显示成功和信息提示；各阶段使用组件原生的进入、退出和进度衔接。',interaction:'点击后启动整段顺序消息。',implementation:'提示内容为官方演示文本，保留官方 Promise 接口示例。'
});
set('ant-tour-guide','Ant Design 官方 Tour 基础示例，以聚光遮罩逐步定位页面操作。',{
  effect:'高亮区域依次定位到 Upload、Save 和更多操作，显示步骤浮层与遮罩。',interaction:'点击 Begin Tour 启动，使用上一步 / 下一步浏览步骤。',implementation:'保留官方代码，仅将原示例封面图片转为本地路径，中文 locale 提供步骤按钮文案。'
});

const animataImplementation='Animata 官方完整源码随案例保存并固定 SHA-256；组件由官方 TSX 直接打包，替换视觉令牌适配原网站深蓝主题。';
const animataSpecs={
  avatars:['Animata 头像组，在重叠头像之间展示身份浮层。','官方重叠、放大与浮层时序保持，浮层上移。','悬停头像查看浮层。','使用官方 items API 换成本地下载的头像。'],
  'hover-icons':['Animata 文字悬停图标，品牌图标随文字区域反馈。','图标旋转弹入，保留官方 logoVariants 与默认品牌图标。','悬停文字；额外键盘聚焦通过等价鼠标事件触发原组件。','仅收窄命中区和主题颜色。'],
  'flip-card':['Animata 双面卡片，用正面与背面内容展示一次翻面。','原 500ms 3D Y 轴翻面保持。','悬停或点击翻面；外层点击和聚焦补充触屏及键盘触发。','用官方 FlipCard.Front/Back 组合主题面板。'],
  comment:['Animata 评论卡片，通过评论上移揭示回复内容。','评论上移，回复面板进入；回复面板仅更换蓝色主题。','悬停查看回复；外层点击和聚焦补充触发。','使用官方 commenter/replier API。'],
  'fluid-tabs':['Animata 流动标签，以弹簧指示器跟随当前项。','保留布局动画，选中滑块以弹簧方式移动。','点击或键盘选择；保留手动键盘激活与焦点逻辑。','使用官方组合 API 与受控 activeIndex。'],
  'shift-tabs':['Animata 移位标签，以旋转与边框反馈区分当前项。','保留未选标签旋转和选中边框变化。','悬停标签可见倾斜，点击选择。','使用官方组合 API；主题改为深蓝与青色。'],
  toggle:['Animata 滑动开关，以滑块位移呈现开关状态。','点击开关时滑块位移。','通过 onChange 显示当前状态，重置重新挂载组件。','直接使用官方 ToggleSwitch。'],
  follow:['Animata 关注按钮，以文字换位切换关注状态。','原 AnimatePresence 与位移动画保持。','点击切换关注 / 已关注。','通过官方 initialText、changeText、animationType API 设为中文内容。'],
  status:['Animata 异步按钮，展示加载到成功再复位的反馈过程。','官方 1500ms 加载与 1500ms 成功反馈保持。','点击启动加载 / 成功 / 复位过程。','按钮源只在构建阶段将固定文案换为中文。'],
  swipe:['Animata 上滑按钮，以双层文字的位移表达状态变化。','原双层 300ms 平移保持。','悬停或聚焦触发文字上滑，补充焦点和点击触发。','使用官方 firstText/secondText 与样式 API。'],
  ripple:['Animata 指针波纹，波纹跟随指针在按钮区域内移动。','保留官方 ripple CSS 和鼠标入场、移动、离场动作。','移动指针查看波纹跟随。','直接使用官方鼠标事件，只将配色换成蓝青主题。'],
  'slide-arrow':['Animata 箭头按钮，以箭头区域扩展带动文字位移。','保留 200ms 扩展及文字位移。','悬停或聚焦触发箭头区域扩展。','使用官方 text/primaryColor API。'],
  press:['Animata 按压按钮，以边框深度压平表达按住状态。','保留官方 active 边框变化与深度回弹。','按住按钮体验按压反馈。','直接使用官方 Duolingo 按压结构；固定按钮文案在构建时改为「按住体验」，不改变动作。'],
  disclose:['Animata 图片开门，以双门移出揭示中间图片。','保留图片 load 触发的双门动画。','点击重播双门移出。','使用官方 src/doorClassName API，配置官方 ease-slow 与 duration-mid 令牌，图片为官方示例同源本地文件。'],
  'images-reveal':['Animata 叠放图片，通过五张照片的错峰入场形成层次。','原 angle、stagger 与 spring 保持，图片逐张进入。','重播入场；悬停时图片扶正。','直接接入官方 5 图动画；只本地化原图片并更换边框主题。'],
  spinner:['Animata 环形加载，以渐变环连续旋转表达等待。','原渐变环和旋转保持。','外层补充暂停续播与可访问状态。','直接使用官方 Spinner。'],
  counter:['Animata 数值计数，以弹簧缓动递增至目标数值。','保留 useInView、useMotionValue 与 damping=60/stiffness=80 弹簧。','点击增加，通过官方 targetValue API 更新目标。','数值更新使用原组件的视口触发与弹簧逻辑。'],
  timeline:['Animata 时间线，以连接线级联点亮反馈当前事件。','保留向下点亮/向上回收的不对称级联延迟。','悬停或聚焦事件可见连接线级联。','使用官方 events、styles、onEventClick API。'],
  shopping:['Animata 清单勾选，用勾选、文字划线和颜色反馈表达完成状态。','原状态和颜色过渡保持。','点击条目勾选或取消；保留原 aria-checkbox。','通过官方 title/items API 传入中文清单。'],
  calendar:['Animata 日历事件，切换日期后按序呈现对应事件。','保留 120ms+90ms 序列入场、溢出摘要与空状态。','切换两组日期数据，查看事件错峰进入。','使用官方 date/events/maxVisible API。'],
  'speed-dial':['Animata 快捷操作，以错峰展开的操作组收纳按钮。','保留 stagger CSS。','点击展开，可执行 actionButtons 中的动作；保留关闭回焦和外部点击关闭。','通过官方 actionButtons API 提供可执行动作。'],
  progress:['Animata 分段进度，通过条段逐格点亮展示推进过程。','保留 250ms 初始延迟与每段 6ms 延迟。','点击推进进度。','通过官方 progress/filledClassName/emptyClassName API 推进进度。']
};
for(const [suffix,[summary,effect,interaction,specific]]of Object.entries(animataSpecs))set('animata-'+suffix,summary,{effect,interaction,...(suffix==='speed-dial'?{keys:'方向键选择，Esc 退出。'}:{}),implementation:animataImplementation+' '+specific});

const easyvImplementation='参考易知微公开交互文档的思路，本地实现；可在本地离线操作。';
set('easyv-number','参考易知微翻牌器文档的数字显示案例，以六位滚动数值展示实时更新。',{
  effect:'本地实现六位数字滚动及快速跳动，对照官方文档描述的数字跳动 / 滚动两类动画。',interaction:'支持更新、恢复与快速跳动。',implementation:'官方翻牌器文档描述实时指标更新；数字、布局与代码为本地编写。 '+easyvImplementation
});
set('easyv-table','参考易知微“点击表格行出现详情数据”思路的本地行选中与明细联动案例。',{
  effect:'本地四行表格选中后高亮，并更新右侧指标和趋势。',interaction:'点击行同步明细。',keys:'支持上下键切换。',implementation:'参考官方的点击回调与明细筛选思路。 '+easyvImplementation
});
set('easyv-tabs','参考易知微选项卡文档的本地标签页案例，把时间范围切换与自动轮播结合。',{
  effect:'开启自动轮播后每 2.4 秒切换一次，本地 SVG/CSS 图形同步更新。',interaction:'手动点击切换本周、本月、本季，也可开启自动轮播。',keys:'左右键切换时间范围。',implementation:'参考官方选项卡的内容切换与自动轮播能力。 '+easyvImplementation
});
set('easyv-drill','参考易知微“交互组件实现数据下钻”思路的本地条形图，把产品汇总连接到渠道明细。',{
  effect:'条形图从产品汇总进入对应渠道明细。',interaction:'点击条形下钻，提供面包屑和返回上级。',implementation:'官方说明以点击产品触发对应详情状态；本例不使用专有图形或地图数据。 '+easyvImplementation
});
set('easyv-timeline','参考易知微时间轴文档的本地趋势浏览案例，以时间节点联动指标与折线位置。',{
  effect:'点击节点同步高亮趋势点与数值，播放时每 1.2 秒推进一步。',interaction:'点击节点定位，支持自动播放、暂停和回到起点。',implementation:'参考官方时间轴的时间状态、播放模式和与组件联动能力。 '+easyvImplementation
});
set('easyv-range','参考易知微滑动条文档的本地双端区间筛选，联动月份、高亮范围与合计。',{
  effect:'本地双端月份输入同步筛选区间、趋势点和合计。',interaction:'调整双端范围，交叉拖动时保持起止有效，支持全年与恢复。',implementation:'参考官方滑动条的自定义范围选择及数值范围变化事件。 '+easyvImplementation
});
set('easyv-panel','参考易知微动态面板文档的本地多状态容器，在设备、告警与能耗之间切换。',{
  effect:'三种状态使用同一容器，切换时渐显。',interaction:'可点击状态点、前后切换或定时轮播。',implementation:'参考官方动态面板的多状态容器、手动切换和渐隐渐现轮播。 '+easyvImplementation
});
set('easyv-cascade','参考易知微下拉菜单与回调数据说明的本地三级筛选，逐级限定区域、站点与类型。',{
  effect:'区域 → 站点 → 类型依次联动，筛选结果同步更新。',interaction:'切换区域重置站点与类型，切换站点重置类型，避免保留无效的下游条件。',implementation:'本地三层筛选更新关联设备，参考官方下拉菜单与回调数据驱动组件的公开说明。 '+easyvImplementation
});

const threeuiImplementation='原始注册源、SHA-256 和 MIT 许可随项目保存；未接入 Pro、整页首页或重型 WebGL 变体。';
set('threeui-circle-controls','ThreeUI 三种圆形图标控件，对照悬停、边缘与按压反馈。',{
  effect:'保留原始悬停、边缘和按压动作。',interaction:'悬停或按压圆形图标查看反馈。',implementation:'背景、表面和字色采用本站深蓝主题。 '+threeuiImplementation
});
set('threeui-modern-toggle','ThreeUI 原始 ModernToggle 的轻量双态开关，以滑块形变与勾号呈现状态变化。',{
  effect:'保留滑块形变、弹簧回弹与勾号切换。',interaction:'切换开关查看两种状态。',implementation:'仅采用轻量 DOM/CSS 版本，不加载玻璃或 Shader 变体。 '+threeuiImplementation
});
set('threeui-top-dock','ThreeUI 原始 Sable 版本的邻近弹簧导航，随指针距离伸展。',{
  effect:'保留指针距离计算与弹簧跟随，减小伸展幅度。',interaction:'移动指针或键盘聚焦导航项。',implementation:'主题统一为本站配色。 '+threeuiImplementation
});
set('threeui-sliding-text','ThreeUI 原始文字滑移按钮，以替身文字进场回应悬停。',{
  effect:'悬停时原文字下移，替身从上方进入。',interaction:'悬停按钮观察双层文字滑移。',implementation:'取原始按钮结构与 Tailwind 动效；Tailwind 预编译为本地 CSS，并换成本站表面和字色。 '+threeuiImplementation
});

const msImplementation='原始完整 HTML+CSS 未改写副本及 SHA-256 随案例保存；通过 ShadowRoot 直接装载原源，额外样式仅适配原网站深蓝主题。';
const msSpecs={
  callout:['连线提示','vnuny','保持原 700ms 淡入与 400ms 连线延伸。','悬停或点击查看提示，增加点击和键盘等效入口。','只收窄布局尺寸、替换说明文字。'],
  'icon-label':['图标说明展开','csemszepp','保持原 300ms 宽度与背景过渡。','悬停或聚焦时图标文字展开；只用原图标说明展开效果，按钮不执行原文案暗示的文件/退出动作。',''],
  lock:['锁定状态','ahmed150up','保留原生 checkbox 与相邻 SVG 的 300ms 填色过渡。','点击锁定 / 解除；补充可访问名称、键盘入口和状态输出。',''],
  pin:['图钉收藏','vinodjangid07','保留原图钉、checked 填色与 active 压缩。','点击收藏 / 取消、按住压缩；补充原隐藏 checkbox 的键盘操作和状态输出。',''],
  search:['搜索输入展开','vnuny','保留原生 checkbox 驱动的 50px↔230px 展开。','点击搜索图标展开；绑定真实文字输入、焦点与输入结果。',''],
  notification:['通知提示','alexruix','保留原 slideIn/textInfo 动画和 avatar 的轻微三轮位移。','新增显示/收起与重播入口，单独收录一次通知动作。',''],
  switch:['方形开关','aasisodiya','保留原 400ms 方形滑块移动与阴影高度反馈。','悬停压低，点击滑动。','只将糖果配色映射到深蓝面板和蓝青状态。'],
  'card-focus':['同组卡片聚焦','david-mohseni','保留原 200ms 模糊、透明度与 0.98 缩放。','悬停或选择时相邻卡片退后；补充点击/键盘选择。','映射为深蓝主题。'],
  'card-fill':['卡片填充强调','rmdhnkhsn','保留原 400ms 填充与文字颜色反馈及底部操作浮标。','悬停或点击查看整卡填充；空链接改为本地可切换状态。','只换主题、简短中文文本。']
};
for(const [suffix,[subject,author,effect,interaction,specific]]of Object.entries(msSpecs))set('ms-'+suffix,`MotionSites 免费 Sections 收录的${subject}案例，原作者 ${author}（Uiverse / MIT）。`,{effect,interaction,implementation:msImplementation+(specific?' '+specific:'')});

const easyvChartImplementation='易知微公开图表交互思路参考，本地实现。使用示例数据，底色与配色沿用本站样式，可在本地运行。';
set('easyv-chart-rotate','参考易知微“旋转轮播饼图”说明的本地二维环形图，结合定位旋转与中心数据。',{
  effect:'本例以二维环形呈现自动旋转轮播、当前系列弧宽增长、中心类目 / 占比 / 真实值和点击数据块旋转定位这组动作。',interaction:'点击扇区定位，支持下一扇区、暂停自动轮播和重播。',implementation:'这些能力来自官方“旋转轮播饼图”公开说明。 '+easyvChartImplementation
});
set('easyv-chart-line','参考易知微“基本折线图”说明的本地折线图，按轴标签轮播提示并对照系列。',{
  effect:'本例按周一至周六巡游提示框，保留首次加载和数据变化过渡。',interaction:'可点击图例筛选、更新两组样例数据并重播。',implementation:'官方文档明确支持提示框按轴标签横向轮播、图例点击筛选，以及首次加载和数据变化动画。 '+easyvChartImplementation
});
set('easyv-chart-reveal','参考易知微“柱状图逐条显示”教程的本地演示，按序揭示六组柱形。',{
  effect:'六组柱形按序出现并保留数据入场动画。',interaction:'提供暂停、单步和重播。',implementation:'官方教程描述以滚动选项卡驱动多选选项卡回调，逐条筛选柱状数据；本例用本地定时器替代产品配置链。 '+easyvChartImplementation
});
set('easyv-chart-rank','参考易知微“轮播排行条形图”说明的本地排名展示，把八项降序数据分成两页。',{
  effect:'每页四条，条形长度和数值保持对应，切页后播放入场。',interaction:'可手动或定时切页。',implementation:'官方说明明确支持自动排序、显示行数，以及翻页和水平切换两类轮播动画。 '+easyvChartImplementation
});
set('easyv-chart-gauge','参考易知微“仪表盘”说明的本地负载仪表，以指针和指标同步表达数值变化。',{
  effect:'滑动负载或点预设值后，指针与指标同步补间，区间显示状态色。',interaction:'滑动负载、点击预设值，支持重播初始值。',implementation:'官方文档明确配置指针、指标数值、分段圆环颜色，并支持实时更新数据和可设时长的动画；本例使用本地 ECharts gauge。 '+easyvChartImplementation
});
set('easyv-chart-liquid','参考易知微“基本水位图”说明的本地水位预警，以双层波浪展示百分比变化。',{
  effect:'双层波浪持续移动，调整水位时液面平滑升降，超过 80% 切为预警色。',interaction:'调整水位查看升降与越线变色。',implementation:'官方文档列出波浪、百分比 / 实际值，以及按数值区间确定状态的能力，常用于水位超限报警。本例用本地原生 SVG 的双层正弦波表达波浪，波形与补间算法为本地实现。 '+easyvChartImplementation
});
set('easyv-chart-scatter','参考易知微“散点图”说明的本地点位过渡，比较两组散点并读取坐标。',{
  effect:'点击更新点位可观察两组散点过渡。',interaction:'图例控制系列显隐，悬停点位显示 X/Y 提示。',implementation:'官方文档明确支持数据变化动画、图例点击筛选及悬停点位显示 X/Y 提示。 '+easyvChartImplementation
});

// Preserve established explanations; only move implementation facts to the shared labels.
for(const id of ['chengtou-finance','ppt-cover','ppt-carousel','ppt-overlap','ppt-mobile','pie-focus','pie-3d','pie-3d-rise','perspective-bars']){
  const record=structured(id);
  if(id==='chengtou-finance')record.sections.find(s=>s.label==='范围').label='实现';
  if(['ppt-cover','ppt-carousel','ppt-overlap'].includes(id))record.sections.find(s=>s.label==='素材').label='实现';
  if(id==='ppt-mobile')record.sections.find(s=>s.label==='范围').label='实现';
  if(id==='pie-focus')record.sections.push({label:'实现',text:'参考 Analythical 教程的本地环形图演示，使用示例数据。'});
  if(id==='pie-3d')record.sections.push({label:'实现',text:'参考用户录屏与 RichCharts 交互制作的本地 3D 饼图原型。'});
  if(id==='pie-3d-rise')record.sections.push({label:'实现',text:'参考用户录屏与 RichCharts 环形图制作的本地 3D 环形图原型。'});
  if(id==='perspective-bars')record.sections.push({label:'实现',text:'参考用户截图制作的本地交互原型，与面积图同源；当前为示例数据。'});
  output[id]=record;
}
const antSpecs={
  'avatar-autosize':['Ant Design 原始头像示例，比较不同字符与留白下的自适应字形。','头像文字自动缩放。','切换字符与留白；外围页面提供重置按钮。'],
  'badge-dynamic':['Ant Design 原始动态徽标示例，展示计数、随机值与提示点。','徽标数字采用组件原有滚动过渡。','数字增减、随机变化与红点开关；外围页面提供重置按钮。'],
  'calendar-events':['Ant Design 原版通知事项日历，在月历和年历中查看日期单元格事件。',null,'支持日期选择、年月下拉、年度视图和日期单元格事件；外围页面提供重置按钮。'],
  'card-tabs':['Ant Design 原始卡片页签示例，在两组卡片中切换对应正文。','选中指示与正文同步更新。','切换两组卡片内的页签；外围页面提供重置按钮。'],
  'comment-editor':['Ant Design 原始评论编辑示例，演示编辑、模拟提交与回复列表更新。','模拟提交显示加载，再插入回复列表。','编辑示例评论并提交；仅在当前页面保存，不对外发送；外围页面提供重置按钮。'],
  'descriptions-density':['Ant Design 原始描述列表示例，对照边框形式与不同信息密度。',null,'切换 default / middle / small，对照有边框和无边框详情字段的排版变化；外围页面提供重置按钮。'],
  'image-preview':['Ant Design 原始多图预览示例，在预览层中查看与调整图片。','预览中可放大、缩小和旋转图片。','打开官方示例图片预览、切换图片；外围页面提供重置按钮。']
};
for(const[suffix,[summary,effect,interaction]]of Object.entries(antSpecs)){
  const id='antd-'+suffix,original=structured(id);
  const implementation=original.sections.filter(s=>s.label!=='说明').map(s=>s.text).join(' ');
  set(id,summary,{effect,interaction,implementation,notes:original.sections.find(s=>s.label==='说明').text});
}
for(const id of ['sticky-top','sticky-bottom']){
  const record=structured(id),main=record.sections.find(s=>s.label==='交互'),actions=record.sections.find(s=>s.label==='操作');
  record.sections=record.sections.filter(s=>s.label!=='操作');
  main.label='动效';
  record.sections.splice(1,0,{label:'交互',text:actions.text});output[id]=record;
}
{
  const record=structured('datav-construction-official');
  record.sections=[record.sections[0],{label:'实现',text:record.sections.filter(s=>['来源','适配'].includes(s.label)).map(s=>s.text).join(' ')},{label:'注意',text:record.sections.find(s=>s.label==='说明').text}];output['datav-construction-official']=record;
}
{
  const record=structured('portfolio-orbit-home');
  const main=record.sections.find(s=>s.label==='主交互'),actions=record.sections.find(s=>s.label==='操作');
  main.label='动效';actions.label='交互';output['portfolio-orbit-home']=record;
}
fs.writeFileSync(path.join(import.meta.dirname,'manual-overrides.json'),JSON.stringify(output,null,2)+'\n');
console.log(`Wrote ${Object.keys(output).length} reviewed descriptions.`);
