# LottieFiles 微反馈收录清单

核验日期：2026-12-02。收录 8 个不同动作，catalog 每项指向一个可操作的独立预览状态。此组是页面中的微反馈应用示例，全部从官方明确标示 Lottie Simple License 的免费详情页取得真实 dotLottie；未将 GIF / MP4 封面作为可操作动画。

| 案例 | 原作者 | 收录理由 / 触发 |
| --- | --- | --- |
| 弹性圆点 | Jorge Andújar | 五个圆点位移、挤压与回弹，循环加载 |
| 环形圆点 | Daris Ali Mufti | 六个环形圆点交替缩放，区别于下落加载 |
| 成功勾选 | Craig Betts | 圆环与勾选依次描边，单次结果反馈 |
| 失败叉号 | LottieFiles | 圆形弹入与叉号显现，点击重试 |
| 查无结果 | Pablo Gringas | 纸张与放大镜查找，空结果反馈 |
| 星形徽标 | sepaesleme | 徽标显现与星形点亮，点击领取 |
| 提醒铃铛 | Stu Kelly | 悬停 / 聚焦正向播放，移开反向恢复 |
| 极简开关 | Yogesh Pal | 两层形状，原动画分段绑定点击开关 |

每个来源、公开 CDN 资源地址、作者、原始文件与适配版 SHA-256 均记录在 `source-manifest.json`，各原始文件旁也有 `*-metadata.json`。`sources/*.lottie` 是下载原件，`sources/*.json` 是原件中解压的矢量时间轴，`animations/*.json` 是配色适配版。`collect-sources.py` 保留最终采集配方；正常打开页面不运行采集脚本。

## 取舍

- [Moses Akio 日夜开关](https://lottiefiles.com/free-animation/toggle-switch-on-and-off-mHU5i3fvDM)：已研究原始 JSON，但有太阳、月亮、流星、云等 18 层；偏装饰，改选两层 Yogesh Pal 开关，不纳入 catalog。
- [Calvin Charlotte empty](https://lottiefiles.com/free-animation/empty-VEETxoui0M)：已研究原始 JSON，人物与纸箱插画更重，改选纸张 / 放大镜空状态，不纳入 catalog。
- [Nik Reyb Notification Bell](https://lottiefiles.com/animation/notification-bell-animation_11060314)：详情为 Premium / Digital License，排除，改选 Stu Kelly 明确免费的版本。
- 同一成功勾选的换色变体不再计数；没有引入大面积粒子、庆祝纸屑、角色场景、Logo 开场或大屏首页。

## 适配与许可

颜色映射为站点蓝青；成功保留绿色语义，失败为红色。失败动画的白色背景层设为透明；原始源文件保持字节不变。几何、蒙版和关键帧时序均保留。hover/toggle 触发代码为本地添加，并非作者原有状态机。

`licenses/Lottie-Simple-License.txt` 保存官方完整条款（FL 9.13.21）。原件及修改版继续受同一许可约束，未附加限制。条款中还明确禁止将文件汇编为类似或竞争服务。作者署名与来源链接在预览中可见。播放器为本地 lottie-web 5.13.0（MIT），完整许可在 `licenses/lottie-web-MIT.txt`。

## 离线运行与复核

直接打开 `index.html#ring`，或通过项目静态服务器打开。其余 hash 为 `dots`、`success`、`error`、`empty`、`badge`、`bell`、`toggle`。所有动画与播放器随目录保存，无运行时 CDN。

```sh
node assets/cases/lottie-collection/build.mjs
node --check assets/cases/lottie-collection/app.js
node assets/cases/lottie-collection/smoke.cjs
```

smoke 使用既有 `/tmp/content-example-check/node_modules/jsdom`；它加载真实本地播放器和实际页面脚本，验证 SVG 不同帧变化、暂停 / 恢复 / 重播 / 循环、hover 正反向、toggle 状态。`qa/overview.png` 是实际 SVG 输出合成的静态检查图，不是动画封面替代。当前未运行浏览器布局自动化。
