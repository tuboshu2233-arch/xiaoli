/* Integration checks. Run with jsdom available on NODE_PATH; this is not browser visual QA. */
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const {JSDOM, VirtualConsole} = require('jsdom');
const root = path.resolve(__dirname, '../..');
const errors = [];
const console = new VirtualConsole();
console.on('jsdomError', error => errors.push(error.message));
const dom = new JSDOM(fs.readFileSync(path.join(root, 'index.html'), 'utf8'), {
  url: 'http://localhost/#category=首页&example=portfolio-orbit-home',
  runScripts: 'outside-only', pretendToBeVisual: true, virtualConsole: console
});
const w = dom.window;
w.matchMedia = media => ({media, matches: false, addEventListener() {}, removeEventListener() {}});
w.eval(fs.readFileSync(path.join(root, 'assets/case-explanations.js'), 'utf8'));
w.eval(fs.readFileSync(path.join(root, 'app.js'), 'utf8') + '\nwindow.collectionCheck = {seed,taxonomy,navigationGroups,state,render,caseNote};');
const {seed, taxonomy, navigationGroups, state, render, caseNote} = w.collectionCheck;
const descriptions = w.SHIDONG_CASE_EXPLANATIONS;
const sources = JSON.parse(fs.readFileSync(path.join(root, 'assets/cases/sources.json')));
assert.equal(seed.length, 140);
assert.equal(new Set(seed.map(item => item.id)).size, 140);
assert.equal(seed.filter(item => item.category === '首页').length, 8);
assert.equal(Object.keys(taxonomy).length, 32);
assert.equal(navigationGroups.length, 7);
assert.equal(Object.keys(descriptions).length, 140);
assert.equal(sources.length, 140);
assert.equal(seed.some(item => item.id === 'numbers'), false);
const counts = {cases: 0, rows: 0, keyboard: 0, parameters: 0};
for (const item of seed) {
  state.category = item.category; state.itemId = item.id; render();
  const body = w.document.querySelector('.notes .note-body');
  const record = descriptions[item.id];
  assert.ok(record, `Missing explanation: ${item.id}`);
  assert.equal(body.querySelectorAll(':scope > p').length, 1, item.id);
  assert.equal(body.querySelector(':scope > p').textContent, record.summary, item.id);
  assert.equal(body.querySelectorAll(':scope > ul').length, 1, item.id);
  assert.ok(record.sections.length >= 1, item.id);
  assert.equal(body.querySelectorAll('li').length, record.sections.length, item.id);
  [...body.querySelectorAll('li')].forEach((li, index) => {
    const section = record.sections[index];
    assert.equal(li.querySelector('b').textContent, section.label, item.id);
    assert.equal(li.textContent, section.label + '：' + section.text, item.id);
    counts.rows += 1;
    if (section.label === '按键') counts.keyboard += 1;
    if (section.label === '参数') counts.parameters += 1;
  });
  assert.equal(w.location.hash.includes('example=' + item.id), true, item.id);
  assert.ok(sources.find(source => source.id === item.id), item.id);
  counts.cases += 1;
}
for (const id of ['portfolio-orbit-home', 'portfolio-depth-home', 'portfolio-book-home']) {
  state.category = '首页'; state.itemId = id; render();
  assert.equal(w.document.querySelectorAll('.example-tab').length, 8);
  assert.equal(w.document.querySelector('.example-tab.active').dataset.example, id);
  const item = seed.find(item => item.id === id);
  assert.equal(w.document.querySelector('iframe').getAttribute('src'), item.asset);
  assert.equal(w.document.querySelector('iframe').getAttribute('sandbox'), 'allow-scripts');
  assert.equal(w.document.querySelector('.case-caption a').textContent.trim(), '打开完整效果');
  const favorite = w.document.getElementById('detail-favorite');
  favorite.click();
  assert.equal(JSON.parse(w.localStorage.getItem('motion-favorites')).includes(id), true);
  favorite.click();
}
// Both structured and user-authored descriptions must render as text, not markup.
descriptions['escape-check'] = {summary: '<img src=x onerror=alert(1)>', sections: [{label: '<label>', text: '<script>bad()</script>'}]};
const fragment = w.document.createElement('div');
fragment.innerHTML = caseNote({id: 'escape-check'});
assert.equal(fragment.querySelector('img,script,label'), null);
assert.ok(fragment.textContent.includes('<script>bad()</script>'));
fragment.innerHTML = caseNote({id: 'saved-check', note: '<script>bad()</script>\n- 交互：<img src=x>'});
assert.equal(fragment.querySelector('img,script'), null);
assert.equal(fragment.querySelector('b').textContent, '交互');
delete descriptions['escape-check'];
const scripts = [...w.document.querySelectorAll('script[src]')].map(script => script.getAttribute('src'));
assert.ok(scripts.findIndex(src => src.startsWith('assets/case-explanations.js')) < scripts.findIndex(src => src.startsWith('app.js')));
assert.deepEqual(errors, []);
dom.window.close();
process.stdout.write(JSON.stringify({date: '2026-12-02', runner: 'jsdom integration; no CSS/compositing validation', passed: true, ...counts}) + '\n');
