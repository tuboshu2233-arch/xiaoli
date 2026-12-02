# React Bits 应用预览

本目录把 React Bits 官方免费目录中的 20 个组件装配为离线可运行的网站应用预览。没有加入 React Bits Pro，也没有加入首页、全文本动画、背景 shader 或重 3D。

- 数值：CountUp、Counter。
- 导航：Dock、PillNav、LineSidebar、RubberSegment。
- 卡片与图片：SpotlightCard、Stack、Carousel、TiltedCard、PixelTransition、AccordionGallery。
- 交互：ClickSpark、Magnet、HoldButton、SquishSwitch。
- 状态反馈：Stepper、SpringCheck、StatusMark、SwipeToast。

筛选清单是 `inventory.json`：2026-12-02 官方 llms.txt 中 220 个免费项目，20 个适配、5 个已存在、195 个排除，每项注明原因。不是全库所有组件均已加入。

## 运行

从站点根目录通过静态服务器打开 `assets/cases/reactbits-collection/index.html#count-up`，其余路由见 `catalog.json`。运行只读取本地 JS、CSS 和 4 张本项目绘制的 SVG 图片，不访问 CDN 或外部图片。预览统一引用上一级 `preview-theme.css`，各案例都有重置按钮，未添加参数设置面板。

## 构建与来源

在本目录执行 `npm ci && npm run build`。沿用 `components/react-bits/node_modules` 中的 React 19.2.6、ReactDOM 19.2.6、GSAP 3.15.1、Hugeicons React 1.1.10、Hugeicons free 4.4.0 与 esbuild 0.28.2，构建前校验精确版本。本目录单独固定 Motion 12.23.12，完整传递依赖由 package-lock.json 锁定。

官方 registry 为 `https://reactbits.dev/r/<Component>-JS-CSS`。`source-manifest.json` 记录官方来源、原始 JSON 与解包文件的 SHA256。构建先核验原始 JSON，再检查完整 JSX/CSS 与 registry 内容完全一致。原组件未改写，主题、示例数据、低幅度参数与宿主放在 `main.jsx` 和 `style.css`。Canvas 图像切换与点击火花也沿用官方原实现。

原始 registry 和完整组件源只放在被忽略的 `.cache/upstream/`、`.cache/components/`。缓存缺失时 build.mjs 从官方重新获取并核验已记录的 SHA256；若官方内容变更，构建停止，需人工复核后更新来源快照。缓存存在时构建不需要联网。

## 许可与发布边界

React Bits 当前许可证是 **MIT + Commons Clause License Condition v1.0**，完整原文保留在 `licenses/React-Bits-LICENSE.txt`。它允许免费用于网站/应用，包括商业用途，但明确禁止把组件本身单独或作为组件集合再分发。本目录交付的是装配后的应用预览，没有提供原始组件下载入口。

发布或打包时必须排除 `.cache/**` 和 `node_modules/**`，二者已在本地 `.gitignore` 中排除。保留应用运行 bundle、宿主、主题、图片、来源/hash 记录和许可证。不得把 `.cache` 作为公开素材包、组件包或下载资源发布。GSAP 标准免费许可证及其余依赖许可证保留在 `licenses/`。

## 验证

`npm run smoke` 将实际 `app.bundle.js` 放入 JSDOM，逐一验证 20 个 hash 路由、关键点击/键盘事件、DOM 状态、回调、本地图片和重置。结果见 `qa-results.json`。脚本默认使用 `/tmp/content-example-check/node_modules/jsdom/lib/api.js`，也可用 `REACTBITS_JSDOM` 指向其它 JSDOM 入口。

JSDOM 中 ResizeObserver、IntersectionObserver、尺寸、Web Animations 和 Canvas API 使用测试桩。未启动浏览器自动化，不能据此认定真实布局、拖动手感、光照、透视或 Canvas 像素效果已通过视觉检查。Canvas 仅验证绘制调用、节点生成和内容切换时序；无 WebGL 组件。
