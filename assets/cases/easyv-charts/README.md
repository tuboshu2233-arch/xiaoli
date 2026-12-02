# EasyV 图表交互动效参考

本组补充 7 个以图表动效为主体的独立案例，标题均带 `EasyV ·`，归入现有图表类目。依据易知微具体公开组件文档自行实现，页面与来源信息统一标注“易知微公开图表交互思路参考 · 本地实现”。没有复制原专有组件源码、付费模板或大屏首页。

| 路由 | 图表主体与动作 | 官方具体文档 |
| --- | --- | --- |
| `#rotate` | 二维环图自动旋转、当前扇区突出、中心数值同步、点击旋转定位 | [旋转轮播饼图](https://easyv.cloud/help/docs/ofkycxarux3hk3fi.html) |
| `#line` | 折线轴提示框轮播、图例显隐、更新数据过渡 | [基本折线图](https://easyv.cloud/help/docs/cw1e4r02nlaggsn4.html) |
| `#reveal` | 六组柱形按序显示、暂停/单步/重播 | [柱状图逐条显示](https://easyv.cloud/help/docs/qoginkhmrss2eng0.html) |
| `#rank` | 排名条分行分页、水平切页入场、自动轮播 | [轮播排行条形图](https://easyv.cloud/help/docs/ga6xx10wmu6bmblg.html) |
| `#gauge` | 指针与数值实时补间、区间颜色与预设负载 | [仪表盘](https://easyv.cloud/help/docs/eni063an61no8ln8.html) |
| `#liquid` | 持续波浪、液面补间升降、越过样例阈值变色 | [基本水位图](https://easyv.cloud/help/docs/pv3xs1z070ad1z2x.html) |
| `#scatter` | 点位坐标动画、悬停读 X/Y、图例筛选 | [散点图](https://easyv.cloud/help/docs/svg6ct1098r4nzi4.html) |

入口为 `index.html`，默认 `#rotate`；`catalog.json` 可直接并入现有案例目录。参考来源、文档 ID、更新时间、明确的官方行为与本地补充分别记录在 `source-manifest.json` 和 `references/*.txt`，摘要是本地撰写，未随项目再分发整篇产品文档。

## 实现与取舍

- 6 例使用现有 `../echarts-gallery/vendor/echarts.min.js`（Apache ECharts 6.1.0，Apache-2.0），实际使用 SVG 渲染器；水位图使用原生 SVG，每帧计算双层正弦波路径与液面插值。ECharts 运行库、LICENSE、NOTICE 均复用已本地保存的文件，见 `runtime-manifest.json`。
- `theme.js` 是本目录独立蓝青皮肤，背景引用 `../preview-theme.css`，控件为深蓝圆角面板。无运行时 CDN、远程字体、图片或账号依赖。
- 旋转环图画布小于 440px 时，环与中心读数改为水平居中、半径减小、图例放到底部；窗口与容器 resize 会重新计算布局。水位图收紧原生 SVG viewBox，窄屏保留主体大小。
- “柱形按序显示”的本地定时器代替官方滚动选项卡 → 多选选项卡 → 柱图的回调配置链，重播/重置、操作按钮、样例数据与实际补间算法均为本地实现。
- 研究过基本饼图、基本环图、多色玫瑰图，但这些具体文档没有给出与本组不同的专用聚焦或点击外移动作，因此没有额外凑数。折线文档未明确实时追加窗口，散点文档未明确涟漪，本组采用文档实际说明的轴提示轮播与数据动画。
- 不是上一组 EasyV 数字、表格、筛选、下钻或时间轴的重复条目；每一项的操作对象是图表本身。

## 验证

```sh
node assets/cases/easyv-charts/build.mjs
node assets/cases/easyv-charts/smoke.cjs
```

`build.mjs` 检查实际交付 JS 的语法、catalog 路由、来源摘要 SHA-256 和本地运行依赖；原生 JS 无需转译打包。

`smoke.cjs` 使用现有 `/tmp/content-example-check/node_modules/jsdom` 加载实际 HTML 与所有交付脚本，真实运行本地 ECharts 6.1.0，不替换图表库。它验证：

- 实际 SVG 输出；环图旋转、仪表指针与散点位置具有前/中/后的补间帧。
- DOM 按钮、滑块、图例 `dispatchAction`、图表事件、自动柱形计时、波浪路径每帧变化及暂停稳定。
- 数据改变、中心读数、排名分页、区间预警、重播/重置与页面卸载清理。
- 环图 720 → 280 → 720px resize 后，图例方向、环中心和画布尺寸正确切换。

检查结果在 `smoke-results.json`。`qa/*.svg` 与 `qa/overview.png` 来自实际渲染输出，仅用于静态目视检查，不替代运行案例。JSDOM 的 Canvas 文字测量使用近似值；未使用浏览器自动化，未将静态导出称为浏览器布局验收。
