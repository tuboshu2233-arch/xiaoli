# MotionSites 免费组件原作适配

9 个简单 CSS 组件，直接装载 MotionSites 已公开标记为 Free 的 Uiverse 原作。MotionSites 公开列表的入口及 Free 标记摘录见 motionsites-evidence.json；原稿取自 Uiverse 官方 Galaxy MIT 仓库，不依赖登录后的下载包。

来源固定为 `uiverse-io/galaxy@adbd2adde0a299a3956ea288fb444ec01891ca41`。upstream/ 保存未改写的完整 HTML+CSS 片段；source-manifest.json 保存每份文件的原作者、MotionSites 来源、固定 commit 原始 GitHub URL 与 SHA-256；licenses/Uiverse-MIT.txt 为仓库完整 MIT。原始署名注释同时保留在运行片段中。

`npm run build`（或 `node build.mjs`）核对原源 hash，生成 cases.js。此集合不需要 npm 依赖。index.html、app.js、cases.js、style.css、licenses/ 与上一级 preview-theme.css 可离线运行。`index.html#search` 等 hash 与 catalog.json 对应，支持 file://，没有运行 CDN、字体、图片或远程脚本。

每次仅将一个原始片段放入开放 ShadowRoot；上游 style 内容逐字保持，附加 scoped CSS 适配深蓝面板、蓝青配色及容器尺寸，不污染站点样式。原有 hover、checked、active 和 keyframes 动作保留。app.js 只补充真实输入、点击/键盘等效触发、状态输出、通知显示/收起、空链接阻止跳转，以及每项重置。

收录：连线说明、图标文字横向展开、锁定颜色过渡、图钉收藏按压、搜索收起展开、通知错峰展开、方形开关、同组卡片聚焦、整卡填充。图标说明归入交互，因为它是行内展开；未冒称为外部导航动作。持续 scale(1.2) 脉冲通知被排除；只保留一种通知动作。

inventory.json 记录六类公开页面提供的 143 个候选链接及本批选择。仅入选的 9 个原稿读取全文并完整保留；未入选条目属于范围选择，不声称已经逐个运行或完成设计质量审计。

`npm test` 使用任务指定的 `/tmp/content-example-check/node_modules/jsdom/lib/api.js` 验证 9/9：真实原生 checkbox、输入、点击和键盘事件；ShadowRoot 原 CSS 不变；状态切换、通知收起/展开、阻止空链接导航及每项重置。检查报告见 smoke-results.json。当前 CUA 不可连接，未进行浏览器动效和窄屏视觉验收；没有用其他浏览器自动化绕过。
