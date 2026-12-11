const storeKey = 'fx-os-ui-size-v4';
const rowBase = 64; // Standard row height in existing FX tables.
// Retain original classification so removed tiers keep their original font sizes.
const originalLevels = [
  { id: 'readout', label: '大号读数', base: 40 },
  { id: 'major', label: '大标题', base: 28, legacy: 'heading' },
  { id: 'emphasis', label: '强调文字', base: 26, legacy: 'heading' },
  { id: 'heading', label: '标题', base: 24 },
  { id: 'parameter', label: '参数与数据', base: 22, legacy: 'body' },
  { id: 'body', label: '正文与表格', base: 20 },
  { id: 'status', label: '状态与标签', base: 18 },
  { id: 'support', label: '辅助文字', base: 16 },
  { id: 'secondary', label: '次要说明', base: 14, legacy: 'support' },
  { id: 'caption', label: '小字备注', base: 12, legacy: 'support' }
];
const adjustableIds = new Set(['heading', 'parameter', 'body']);
const fontLevels = originalLevels.filter(({id}) => adjustableIds.has(id));
const limits = {
  rows: { min: -16, max: 24, step: 4 },
  ...Object.fromEntries(fontLevels.map(({id, base}) => [id, { min: Math.max(-6, 10 - base), max: 6, step: 2 }]))
};
const values = Object.fromEntries([['rows', rowBase], ...fontLevels.map(({id, base}) => [id, base])]);
const previousTier = Object.fromEntries(fontLevels.map(({id, legacy}) => [id, legacy ?? id]));

function valid(value, { min, max, step }) {
  return Number.isInteger(value) && value % step === 0 ? Math.min(max, Math.max(min, value)) : 0;
}

function readPreferences() {
  try {
    const v1 = JSON.parse(sessionStorage.getItem('fx-os-ui-size-v1') || '{}');
    const v2 = JSON.parse(sessionStorage.getItem('fx-os-ui-size-v2') || 'null');
    const v3 = JSON.parse(sessionStorage.getItem('fx-os-ui-size-v3') || 'null');
    const saved = JSON.parse(sessionStorage.getItem(storeKey) || 'null') ?? v3;
    return Object.fromEntries(Object.entries(limits).map(([key, range]) => [
      key, valid(saved ? saved[key] : key === 'rows' ? 0 : v2 ? v2[previousTier[key] ?? key] : v1?.font, range)
    ]));
  } catch {
    return Object.fromEntries(Object.keys(limits).map(key => [key, 0]));
  }
}

function fontTier(size) {
  return originalLevels.reduce((closest, level) =>
    Math.abs(level.base - size) < Math.abs(closest.base - size) ? level : closest);
}

const textNodes = 'p, span, td, th, label, input:not([type="checkbox"], [type="radio"], [type="range"]), textarea, select, button, pre, [contenteditable="true"]';

function getOriginalText(element) {
  return element.matches('input, select, textarea') ||
    [...element.childNodes].some(node => node.nodeType === Node.TEXT_NODE && node.textContent.trim());
}

function measureTableRows(root) {
  for (const table of root.querySelectorAll('.fx-table')) {
    table.parentElement.setAttribute('data-fx-table-scroll', '');
  }

  const listSelector = '[data-name="列表"], [data-name="文件列表"]';
  const geometry = [];
  for (const list of root.querySelectorAll(listSelector)) {
    const children = [...list.children];
    const bodyRows = children.filter(child => child.hasAttribute('data-striped-row'));
    if (bodyRows.length) {
      const header = children[0];
      const rows = bodyRows.includes(header) ? bodyRows : [header, ...bodyRows];
      list.setAttribute('data-fx-table-scroll', '');
      for (const [index, row] of rows.entries()) {
        geometry.push({row, height: row.offsetHeight, top: row.classList.contains('fig-slot') ? row.offsetTop : null, index, minimum: 48});
      }
    }
    const lifeRows = [...list.querySelectorAll('.life-list .life-row')];
    if (!lifeRows.length) continue;
    list.setAttribute('data-fx-table-scroll', '');
    for (const row of lifeRows) {
      geometry.push({row, height: row.offsetHeight, top: null, index: 0, minimum: row.offsetHeight >= 80 ? 72 : 48});
    }
  }

  for (const {row, height, top, index, minimum} of geometry) {
    if (!height) continue;
    row.setAttribute('data-fx-table-row', '');
    row.style.setProperty('--fx-row-base-height', height + 'px');
    row.style.setProperty('--fx-row-min-height', Math.min(height, minimum) + 'px');
    if (top !== null) {
      row.setAttribute('data-fx-table-absolute-row', '');
      row.style.setProperty('--fx-row-base-top', top + 'px');
      row.style.setProperty('--fx-row-index', index);
    }
  }
}

export function connectUiSize(stage) {
  const state = readPreferences();

  const widget = document.createElement('div');
  widget.className = 'ui-size-widget';
  widget.innerHTML = `
    <button type="button" class="ui-size-trigger" aria-controls="fx-ui-size-panel" aria-expanded="false"
      aria-haspopup="dialog" data-node-id="648:20384">
      <img src="./assets/ui-size-adjustment.svg" alt="" width="40" height="40" data-node-id="648:20357">
      <span data-node-id="648:20382">UI调节器(临时)</span>
    </button>
    <section id="fx-ui-size-panel" class="ui-size-panel" role="dialog" aria-labelledby="fx-ui-size-title" hidden>
      <header class="ui-size-heading">
        <h2 id="fx-ui-size-title">UI调节器(临时)</h2>
        <button type="button" class="ui-size-close" aria-label="关闭界面调节">×</button>
      </header>
      <p class="ui-size-note">仅调整内容区，顶部和底部操作栏不变。</p>
      <div class="ui-size-row ui-size-height-row" role="group" aria-labelledby="fx-row-label">
        <div class="ui-size-level"><span id="fx-row-label">表格行高</span><small>标准行 · 默认 ${rowBase} px</small></div>
        <div class="ui-size-control">
          <div class="ui-size-stepper">
            <button type="button" data-size="rows" data-direction="-1" aria-label="减小表格行高">−</button>
            <output id="fx-row-value" aria-live="polite" aria-labelledby="fx-row-label">${rowBase} px</output>
            <button type="button" data-size="rows" data-direction="1" aria-label="增大表格行高">+</button>
          </div>
          <button type="button" class="ui-size-reset" data-reset="rows" aria-label="恢复表格行高默认值">恢复默认</button>
        </div>
      </div>
      <div class="ui-size-font-levels" role="group" aria-labelledby="fx-font-levels-title">
        <div class="ui-size-levels-heading">
          <h3 id="fx-font-levels-title">字号分级</h3>
          <span>从大到小 · 设计 px</span>
        </div>
        <div class="ui-size-font-list">
          ${fontLevels.map(({id, label, base}) => `
            <div class="ui-size-row ui-size-font-row" role="group" aria-labelledby="fx-font-${id}-label">
              <div class="ui-size-level">
                <span id="fx-font-${id}-label">${label}</span>
                <small>默认 ${base} px</small>
              </div>
              <div class="ui-size-control">
                <div class="ui-size-stepper">
                  <button type="button" data-size="${id}" data-direction="-1" aria-label="减小${label}字号">−</button>
                  <output id="fx-font-${id}-value" aria-live="polite" aria-labelledby="fx-font-${id}-label">${base} px</output>
                  <button type="button" data-size="${id}" data-direction="1" aria-label="增大${label}字号">+</button>
                </div>
                <button type="button" class="ui-size-reset" data-reset="${id}" aria-label="恢复${label}默认字号">恢复默认</button>
              </div>
            </div>`).join('')}
        </div>
      </div>
    </section>`;
  stage.append(widget);

  const trigger = widget.querySelector('.ui-size-trigger');
  const panel = widget.querySelector('.ui-size-panel');
  const close = widget.querySelector('.ui-size-close');
  const resets = [...widget.querySelectorAll('[data-reset]')];
  const steps = [...widget.querySelectorAll('[data-direction]')];
  const format = key => (values[key] + state[key]) + ' px';

  function apply() {
    stage.classList.toggle('fx-has-table-row-size', state.rows !== 0);
    stage.classList.toggle('fx-has-font-size', fontLevels.some(({id}) => state[id] !== 0));
    stage.style.setProperty('--fx-row-offset', state.rows + 'px');
    widget.querySelector('#fx-row-value').value = format('rows');
    for (const {id} of fontLevels) {
      stage.style.setProperty('--fx-font-' + id + '-offset', state[id] + 'px');
      widget.querySelector('#fx-font-' + id + '-value').value = format(id);
    }
    for (const button of steps) {
      const key = button.dataset.size;
      const limit = button.dataset.direction === '1' ? limits[key].max : limits[key].min;
      button.setAttribute('aria-disabled', String(state[key] === limit));
    }
    for (const button of resets) button.setAttribute('aria-disabled', String(state[button.dataset.reset] === 0));
  }

  function save() {
    try { sessionStorage.setItem(storeKey, JSON.stringify(state)); } catch {}
    apply();
  }

  function toggle(open, restoreFocus = false) {
    panel.hidden = !open;
    trigger.setAttribute('aria-expanded', String(open));
    if (open) close.focus({ preventScroll: true });
    else if (restoreFocus) trigger.focus({ preventScroll: true });
  }

  trigger.addEventListener('click', () => toggle(panel.hidden, true));
  close.addEventListener('click', () => toggle(false, true));
  for (const button of steps) button.addEventListener('click', () => {
    if (button.getAttribute('aria-disabled') === 'true') return;
    const key = button.dataset.size;
    state[key] += Number(button.dataset.direction) * limits[key].step;
    save();
  });

  for (const button of resets) button.addEventListener('click', () => {
    if (button.getAttribute('aria-disabled') === 'true') return;
    state[button.dataset.reset] = 0;
    save();
  });

  document.addEventListener('pointerdown', event => {
    if (!panel.hidden && !widget.contains(event.target)) toggle(false);
  }, true);
  document.addEventListener('keydown', event => {
    if (!panel.hidden && event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      toggle(false, true);
    }
  }, true);
  window.addEventListener('hashchange', () => toggle(false));
  apply();

  return {
    measure(...roots) {
      // Measure with adjustments temporarily disabled, so moving between screens
      // (including loading a drawer) cannot add the same offset twice.
      stage.classList.remove('fx-has-table-row-size', 'fx-has-font-size');
      for (const root of roots) measureTableRows(root);
      const sizes = roots.flatMap(root => [...root.querySelectorAll(textNodes)]).flatMap(element => {
        if (!getOriginalText(element)) return [];
        const size = parseFloat(getComputedStyle(element).fontSize);
        return size >= 12 ? [[element, size]] : [];
      });
      for (const [element, size] of sizes) {
        const level = fontTier(size);
        if (!adjustableIds.has(level.id)) continue;
        element.style.setProperty('--fx-text-size', size + 'px');
        element.setAttribute('data-fx-size-text', level.id);
        element.style.setProperty('--fx-font-offset', 'var(--fx-font-' + level.id + '-offset, 0px)');
      }
      apply();
    }
  };
}
