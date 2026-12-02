# 案例说明格式数据

`assets/case-explanations.js` 是经典浏览器脚本，设置：

```js
window.SHIDONG_CASE_EXPLANATIONS = {
  'case-id': {
    summary: '一段具体简介，不带“简介：”标签。',
    sections: [{ label: '动效', text: '已知动作与细节。' }]
  }
};
```

数据从现有案例说明与三条首页 catalog 整理，不修改原始说明、来源记录或许可。原来已有细节的说明优先保留；单段说明按实际对象、动作、输入方式与实现来源重新分组。没有明确按键、参数或用户输入时不增加对应承诺。

生成与检查：

```sh
node verification/description-format/build-manual-overrides.mjs
node verification/description-format/generate.mjs
node verification/description-format/verify.mjs
```

- `manual-overrides.json`：85 条人工复核的分组。
- `rb-lottie-overrides.json`：20 条 React Bits 与 8 条 Lottie 人工复核的分组。
- 其余 27 条直接保留现有简介与标签事实。
- `validation.json`：覆盖数、标签数及需要解释的缺项。
- `fact-audit.json`：所有 ID、单段简介、非空分项、数字/API/版本、来源与许可关键事实、明确缺项理由的检查结果。
- `review.txt`：原说明与新分组逐条对照，便于人工复查。

6 条案例有意少一类标签：两条 ECharts 自动演示和 DataV 整页自动大屏没有已知手动交互；Ant Design 日历、描述列表与全局空状态没有承诺独立动画。它们保留已知内容，不用「暂无」补齐。

事实检查是对已有说明和元数据的核对，不代表再次审计每个上游组件源码或完成浏览器视觉检查。页面如何渲染加粗标签与列表由主应用负责。
