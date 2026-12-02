# Apache ECharts 官方实例 · 本地收录

此目录收录 Apache ECharts 官方示例的 **原始 TypeScript、官方数据与本地运行版**。不是根据截图重新绘制，也不声称是业务项目案例。

包含 8 个效果，填补 4 个表现形式分类：

| 分类 | 示例 | 保留的原始效果 |
| --- | --- | --- |
| 折线图 | Line Race | 10 秒折线入场、末端标签避让、轴触发提示 |
| 折线图 | Line Gradient | 两坐标系分别按 x/y 方向映射渐变 |
| 柱状图 | Bar Race | 3 秒数据更新、前三名动态排序、数值动画 |
| 柱状图 | Bar Gradient | 渐变与背景轨道、点击柱体触发区间缩放 |
| 散点图 | Bubble Gradient | 两年份气泡、径向渐变、悬停系列聚焦 |
| 散点图 | Effect Scatter | 两个重点样本的连续涟漪效果 |
| 其他 | Radar | 六维预算对照、图例显隐、入场动画 |
| 其他 | Sankey Energy | 渐变连线、相邻路径高亮、节点拖动 |

## 来源与许可证

- 官方示例库：https://github.com/apache/echarts-examples
- 官方可运行画廊：https://echarts.apache.org/examples/zh/index.html
- 已核验源码 revision：`88ca004030e999073a15303e5fe32462b8fefae2`
- 运行库：npm 官方 `echarts@6.1.0` 分发包中的 `dist/echarts.min.js`。
- 收录日期：2026-12-02。
- `provenance.json` 记录每个官方来源的不可变地址、SHA-256 以及运行库版本。
- `sources/*.ts` 与 `data/*.json` 已逐字节对照该 revision 确认一致。
- Apache-2.0 许可证分别保留在 `EXAMPLES-LICENSE.txt`、`ECHARTS-LICENSE.txt`；运行库的 `ECHARTS-NOTICE.txt` 一并保留。

## 离线接入边界

官方源文件不修改。`build.mjs` 做本地包装与 TypeScript 转译：实例化 ECharts、在源码没有主动 setOption 时提交 option、响应容器尺寸变化、增加重新播放按钮。

两处原作者 `$.get` 数据请求由本地内联 JSON 回调适配，避免在 iframe 的 opaque origin 沙箱内跨源读取数据。原始 JSON 另行保留以便核验。示例的数据、随机生成逻辑、时间间隔和事件处理保持原文。`chart-theme.js` 为展示适配层：将背景改为透明以透出原站深蓝渐变，同步调整标题、坐标轴、图例、网格、提示框与蓝青配色。原始示例的浅灰画布及气泡背景只在渲染配置中覆盖，`sources/` 原文件不变。所有渲染资源本地化，运行时无需 CDN。

构建（使用项目已安装的 esbuild）：

```sh
node assets/cases/echarts-gallery/build.mjs
```

运行入口为每个同名子目录中的 `index.html`。`catalog.json` 为收藏站点的种子数据清单。

## 检查

8 个原始源文件与 2 个数据文件的不可变 revision 核验通过。构建后在 Node VM 中检查全部 8 页均生成有效 chart option；Line Race 的 8 个系列和 9 个数据集、Sankey 的节点／连线、Bar Race 更新回调，以及渐变柱的 dataZoom 点击回调均通过。页面实际渲染由主任务统一验证。
