# 易知微公开交互思路参考 · 本地实现

核验日期：2026-12-02。先从 [EasyV 官方帮助中心](https://easyv.cloud/help) 的组件使用、交互能力入口查阅具体文档，再提取简单行为。未使用 SEO topic 聚合页作为唯一事实来源，也未复制付费模板、专有图形或内部源码。

共收录 8 个可操作案例；每项在预览底部与 catalog 中都标明“易知微公开交互思路参考 · 本地实现”。本组不是 EasyV 官方组件的本地分发版。

| 案例 | 参考的官方公开说明 | 本地实现 |
| --- | --- | --- |
| 数字翻牌 | [翻牌器](https://easyv.cloud/help/docs/hou10wokm3s4awr4.html) 的跳动 / 滚动、实时更新 | 六位 CSS 数字栈，更新 / 恢复 / 快速跳动 |
| 表格详情 | [点击表格行出现详情数据](https://easyv.cloud/help/docs/xp5yf11msbe62sn2.html) 的点击回调与筛选 | 选中行高亮，指标与趋势随行更新；上下键切换 |
| 选项卡轮播 | [选项卡](https://easyv.cloud/help/docs/sdkozvm2gg0vuaa3.html) 的标签切换与轮播 | 三组数据、键盘方向键、可停自动轮播 |
| 下钻返回 | [交互组件实现数据下钻](https://easyv.cloud/help/docs/rhbpk4h5zov6n11z.html) 的产品点击切换详情状态 | 产品汇总 → 渠道明细 → 返回汇总，保留面包屑 |
| 时间轴 | [时间轴](https://easyv.cloud/help/docs/pbskxzaroiqge6ao.html) 的播放与时间状态联动 | 时间节点定位、播放 / 暂停、回到起点，趋势点同步 |
| 区间筛选 | [滑动条](https://easyv.cloud/help/docs/fwonbekludhksfne.html) 的自定义范围与数值变化事件 | 两端月份选择、交叉约束、趋势范围与合计同步 |
| 动态面板 | [动态面板](https://easyv.cloud/help/docs/rhauqqluv0k2s705.html) 的多状态容器、渐隐渐现与轮播 | 同容器设备 / 告警 / 能耗切换，前后翻页与状态点 |
| 多级联动 | [下拉菜单](https://easyv.cloud/help/docs/tloep2xg9tmhr9gt.html) 与 [回调](https://easyv.cloud/help/docs/hh41bgnwupfvckv4.html) 的参数传递 | 区域 → 站点 → 类型，上游改变时重置下游、刷新设备 |

## 源码与取舍

- 上表具体官方文档公开了产品行为和配置步骤，未找到这些成品组件可免费复制的完整源码及开源许可。因此统一使用本地原生 JS / SVG / CSS 编写，不冒称原版源码。具体来源、文档 ID、更新时间、研究摘要与哈希见 `source-manifest.json` 和 `references/*.txt`。
- 检索到 [@easyv/react-component-builder](https://www.npmjs.com/package/%40easyv/react-component-builder) 等公开 npm 开发工具，但该包显示 License 为 none，而且它不是上述成品案例源码，因此未使用。第三方普通翻牌器仓库也未冒充 EasyV 来源。
- 不采用地图、三维场景、大屏首页或复杂模板；下钻以简洁产品条形表达，避免下载专有地图素材。
- 选项卡案例切换图表数据，动态面板案例切换多组件内容状态；各自按一个实质交互计数，没有把三种标签或三种面板状态拆为多个案例。
- 多级联动的重置规则、键盘操作、返回按钮、示例数据与版式是本地补充，文档没有逐像素复刻要求。
- 原始官方文档只用于研究；目录内保存自行撰写的短摘要和来源，不再分发整篇产品文档。

## 运行与复核

打开 `index.html#number`，其余 hash 为 `table`、`tabs`、`drill`、`timeline`、`range`、`panel`、`cascade`。所有 JS、CSS、SVG 均本地运行，无第三方运行时依赖，也不需要 EasyV 账号。

```sh
node --check assets/cases/easyv-collection/app.js
node assets/cases/easyv-collection/smoke.cjs
```

smoke 使用既有 `/tmp/content-example-check/node_modules/jsdom`，加载实际交付页面后执行点击、上下 / 左右键、自动轮播计时、时间轴播放、区间交叉约束、下钻返回与多级筛选重置。8 项全部通过，结果保存在 `smoke-results.json`。当前未运行浏览器布局自动化；移动端由 `style.css` 600px 断点切为单列，控件使用原生按钮 / select / range。
