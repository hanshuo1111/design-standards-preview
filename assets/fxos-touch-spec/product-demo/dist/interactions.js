import { connectToolLibrary } from './tool-library.js?v=final-audit';
import { connectHistorySettings } from './history-settings.js';
import { connectToolSettings } from './tool-settings.js?v=preview-labels';
import { connectMachinePreview } from './machine-preview.js?v=warm-home';

const navigation = {
  首页: 'home', 刀具: 'tools', 履历: 'history',
  程序管理: 'program', 刀具管理: 'tools', 刀具检查: 'tools', 机床状态: 'machine',
  机床操作: 'machine', 设备总览: 'device', 系统设置: 'device',
  刀具清单: 'tools', 刀具寿命: 'life', 刀具库: 'tool-library', 工件刀序: 'operations', 生产统计: 'production',
  加工事件: 'history', 事件摘要: 'history', 工况甘特: 'gantt', 程序文件: 'program',
  程序传输: 'transfer', 设备管理: 'device', 主题切换: 'theme', 消息: 'messages',
  图形: 'tool-library', 表格: 'tool-editor', 列表配置: 'tool-settings', 刀库配置: 'tool-settings-more'
};
export const launcherRoute = label => navigation[label];

const toolPages = new Set(['tools','life','tool-library','tool-editor','tool-detail','operations','magazine','tool-settings','tool-settings-more']);
const historyPages = new Set(['history','gantt','production','history-settings']);
const editorDrafts = new Map();
const text = node => node.textContent.trim().replace(/\s+/g, ' ');
const byName = (root, name) => root.querySelectorAll('[data-name="' + name + '"]');

function activate(element, work, label = text(element)) {
  if (!element || element.hasAttribute('data-ui-action')) return;
  element.dataset.uiAction = '';
  if (element.tagName !== 'BUTTON') {
    element.tabIndex = 0;
    element.setAttribute('role', 'button');
    element.addEventListener('keydown', event => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      if (event.target !== element) return;
      event.preventDefault();
      element.click();
    });
  }
  if (label) element.setAttribute('aria-label', label);
  element.addEventListener('click', work);
}

const segmentSamples = new WeakMap();

function readSegmentColors(group, samples) {
  for (const [state, tab] of samples) {
    const hadClass = tab.classList.contains('segment');
    const pressed = tab.dataset.pressed;
    tab.classList.remove('segment');
    delete tab.dataset.pressed;
    const label = tab.querySelector('p, span') ?? tab;
    group.style.setProperty('--segment-' + state + '-bg', getComputedStyle(tab).backgroundColor);
    group.style.setProperty('--segment-' + state + '-text', getComputedStyle(label).color);
    if (hadClass) tab.classList.add('segment');
    if (pressed !== undefined) tab.dataset.pressed = pressed;
  }
}

export function refreshSegmentColors(root) {
  for (const group of root.querySelectorAll('[data-segment-colors]')) {
    readSegmentColors(group, segmentSamples.get(group));
  }
}

export function updateThemeControls(root, theme) {
  for (const choice of root.querySelectorAll('[data-theme-option]')) {
    choice.setAttribute('aria-pressed', String(choice.dataset.themeOption === theme));
  }
  for (const button of root.querySelectorAll('.theme-toggle')) {
    const label = theme === 'light' ? '深色' : '浅色';
    button.title = '切换到' + label + '模式';
    button.setAttribute('aria-label', button.title);
  }
}

function connectSegments(group, onSelect = () => {}, interactive = true) {
  const tabs = [...group.children].filter(tab => text(tab));
  if (tabs.length < 2) return;
  function select(active, updateBackground) {
    for (const tab of tabs) {
      const selected = String(tab === active);
      if (updateBackground) tab.dataset.pressed = selected;
      tab.setAttribute('aria-pressed', selected);
    }
  }
  const initial = tabs.find(tab => tab.getAttribute('aria-pressed') === 'true' ||
    tab.className.includes('#8b8b8b'));
  const selected = initial ?? tabs[0];
  const normal = tabs.find(tab => tab !== selected);
  const samples = [['on', selected], ['off', normal]];
  segmentSamples.set(group, samples);
  group.dataset.segmentColors = '';
  readSegmentColors(group, samples);
  select(selected, false);
  for (const tab of tabs) {
    tab.classList.add('segment');
    if (interactive) activate(tab, () => {
      select(tab, true);
      onSelect(text(tab));
    });
  }
}

function connectSearch(root) {
  for (const box of root.querySelectorAll('[data-name="搜索"], [data-name="Search"], [data-name="搜索框"]')) {
    const placeholder = [...box.querySelectorAll('p')].find(p => /^搜索/.test(text(p)));
    if (!placeholder || box.querySelector('input')) continue;
    const input = document.createElement('input');
    input.type = 'search';
    input.placeholder = text(placeholder);
    input.setAttribute('aria-label', input.placeholder);
    input.dataset.sourceSearch = '';
    input.className = placeholder.className;
    placeholder.replaceWith(input);
    input.addEventListener('input', () => {
      const query = input.value.trim().toLowerCase();
      const candidates = root.querySelectorAll('.fx-table tbody tr, [data-name="File Item"]');
      for (const row of candidates) row.hidden = !text(row).toLowerCase().includes(query);
    });
    const clear = box.querySelector('[data-name^="Clear"]');
    activate(clear, () => {
      input.value = '';
      input.dispatchEvent(new Event('input'));
      input.focus();
    }, '清除搜索');
  }
}

function connectProgram(root, notify) {
  const editor = root.querySelector('[data-name="Program Editor"]');
  if (!editor) return;
  const editorLines = [...editor.querySelectorAll('p')].filter(p => /^(N\d|G\d|O\d{4}|%$)/.test(text(p)));
  let source = 'O0417';
  for (const file of byName(root,'File Item')) {
    activate(file, () => {
      const name = text(file).split(' ')[0];
      for (const row of byName(root,'File Item')) row.dataset.pressed = String(row === file);
      source = name;
      const saved = editorDrafts.get(source);
      if (saved) editorLines.forEach((line,i) => { if (saved[i] != null) line.textContent = saved[i]; });
      else if (editorLines[0]) editorLines[0].textContent = name.replace(/\.[^.]+$/, '');
    });
  }
  for (const edit of byName(root,'Edit')) activate(edit, () => {
    for (const line of editorLines) line.contentEditable = 'plaintext-only';
    editorLines[0]?.focus();
  }, '编辑程序');
  for (const save of byName(root,'Save')) activate(save, () => {
    editorDrafts.set(source,editorLines.map(text));
    for (const line of editorLines) line.contentEditable = 'false';
    notify('程序已保存到本次预览');
  }, '保存程序');
}

function connectToolLife(root, navigate) {
  for (const icon of byName(root, 'Add Tool')) {
    activate(icon.parentElement, () => navigate('tool-detail'), '添加刀具');
  }
  for (const icon of byName(root, 'Open Details')) {
    activate(icon.parentElement, () => navigate('tool-detail'), '刀具详情');
  }
  for (const icon of byName(root, 'Delete Tool')) {
    activate(icon.parentElement, () => icon.closest('.life-row').remove(), '移除刀具');
  }
  for (const icon of byName(root, 'Reset Usage')) {
    activate(icon.parentElement, () => {
      const row = icon.closest('.life-row');
      const meter = row.querySelector('[data-name="进度条"]');
      const fill = meter.querySelector('[data-name="Rectangle"]') ?? document.createElement('div');
      fill.style.cssText = 'height:100%;width:100%;background:var(--text-secondary)';
      meter.replaceChildren(fill);
      meter.parentElement.querySelector('p').textContent = '100%';
      row.querySelector('[data-name="Tool Life"] p').textContent = '0';
      const status = [...row.querySelectorAll('p')].find(label => text(label) === '用尽');
      if (status) {
        status.textContent = '使用中';
        status.style.color = '#5ec41a';
        status.parentElement.style.backgroundColor = 'rgba(149,229,34,.1)';
      }
    }, '重置寿命');
  }
}

const bottomItems = '[data-name^="基础控件/底部导航菜单"]';

export function bottomNavigationLabel(page) {
  return toolPages.has(page) ? '刀具' : historyPages.has(page) ? '履历' :
    ['program', 'transfer'].includes(page) ? '程序管理' : '首页';
}

export function updateBottomNavigation(root, active, page) {
  const items = [...root.querySelectorAll(bottomItems)];
  const primary = items.find(item => text(item) === active);
  const shortcut = active !== 'APP' && (active === '首页' || !primary)
    ? items.find(item => item.dataset.dockPin && launcherRoute(item.dataset.dockPin) === page)
    : null;
  for (const item of items) {
    if (item === (shortcut ?? primary)) item.setAttribute('aria-current', 'page');
    else item.removeAttribute('aria-current');
  }
}

export function connectScreen(root, page, { navigate, notify, closeOverlay, setTheme }) {
  const go = (element, route, label) => activate(element, () => navigate(route), label);

  for (const item of root.querySelectorAll(bottomItems)) {
    const label = text(item);
    const target = label === 'APP' ? 'apps' : navigation[label];
    if (target) go(item, target, label);
    else {
      item.setAttribute('role', 'button');
      item.setAttribute('aria-label', label);
      item.setAttribute('aria-disabled', 'true');
    }
  }

  for (const tabs of root.querySelectorAll('[data-name$="选项卡"][data-node-id], [data-name="分段选择器"]')) {
    const isRouteGroup = [...tabs.children].every(tab => navigation[text(tab)]);
    if (tabs.closest('.life-list')) {
      connectSegments(tabs);
      continue;
    }
    connectSegments(tabs, label => navigate(navigation[label]), isRouteGroup);
    if (tabs.dataset.name === '履历选项卡') {
      tabs.querySelector('[aria-pressed="true"]')?.setAttribute('aria-current', 'page');
    }
  }
  const scopes = root.querySelectorAll('[data-name$="侧栏"],[data-name="中心"]');
  for (const scope of scopes) {
    for (const label of scope.querySelectorAll('p')) {
      const value = text(label);
      let route = navigation[value];
      if (value === '设置') route = historyPages.has(page) ? 'history-settings' : 'tool-settings';
      if (value === '刀具库') route = label.closest('[data-name="刀具侧栏"]') ? 'magazine' : 'tool-library';
      if (value === 'APPS') route = 'apps';
      if (route) {
        const item = label.parentElement.parentElement;
        if (scope.dataset.name === '履历侧栏' && (route === page || (page === 'gantt' && route === 'history'))) {
          item.setAttribute('aria-current', 'page');
        }
        go(item, route, value);
      }
    }
  }
  for (const card of root.querySelectorAll('[data-name$=" Item"],[data-name="应用"]')) {
    if (!card.closest('[data-name="应用启动器"]')) continue;
    const label = text(card);
    if (navigation[label]) {
      go(card, navigation[label], label);
    } else if (page === 'apps') {
      card.setAttribute('aria-disabled', 'true');
    }
    if (page === 'apps' && card.hasAttribute('data-app-placeholder')) {
      const icon = card.querySelector('img');
      if (icon) {
        const glyph = document.createElement('span');
        glyph.className = icon.className;
        glyph.dataset.placeholderIcon = '';
        glyph.setAttribute('aria-hidden', 'true');
        glyph.style.setProperty('--app-icon', 'url(' + JSON.stringify(icon.src) + ')');
        icon.replaceWith(glyph);
      }
    }
  }
  for (const [name,route,label] of [
    ['icon-user','device','设备与系统设置'],['icon-remind','messages','消息管理'],
    ['模式切换','status','机床状态']
  ]) {
    for (const element of byName(root,name)) go(element,route,label);
  }
  for (const [id, target, label] of [
    ['264:53578', 'device', '设备与系统设置'],
    ['264:53582', 'messages', '消息管理']
  ]) {
    for (const icon of root.querySelectorAll('[data-node-id$="' + id + '"]')) go(icon, target, label);
  }
  for (const name of ['关闭按钮','Close Button']) {
    for (const element of byName(root,name)) activate(element, event => {
      event.stopPropagation();
      closeOverlay();
    }, '关闭');
  }
  for (const element of byName(root,'中')) {
    if (/^O\d{4}/.test(text(element))) go(element,'program-popup','当前运行程序');
  }
  for (const el of root.querySelectorAll('[data-route]')) activate(el, event => {
    event.stopPropagation();
    navigate(el.dataset.route);
  }, el.getAttribute('aria-label') || text(el));
  for (const group of byName(root,'坐标系切换')) {
    const values = [...root.querySelectorAll('[data-name="Axis values"] p')].filter(p => /^-?\d+\.\d+$/.test(text(p)));
    const baseline = values.map(p => Number(text(p)));
    connectSegments(group, label => {
      if (label === '刀库配置' || label === '列表配置') navigate(navigation[label]);
      const offsets = {绝对:0,相对:12.5,机械:48,剩余:124.5};
      if (label in offsets) values.forEach((p,i) => { p.textContent = (baseline[i] - offsets[label]).toFixed(3); });
    });
  }
  for (const group of root.querySelectorAll('[data-name="Time Range Options"],[data-name="Toggle"]')) connectSegments(group);
  for (const group of byName(root,'通知分类')) {
    group.classList.add('notification-segments');
    const messages = root.querySelector('[data-name="Notification list"]');
    connectSegments(group, label => { messages.hidden = !label.startsWith('消息'); });
  }

  for (const slot of root.querySelectorAll('[data-name="右"] > [data-name="Calendar Icon"]')) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'theme-toggle';
    const icon = document.createElement('span');
    icon.className = 'theme-toggle-icon';
    icon.setAttribute('aria-hidden', 'true');
    button.append(icon);
    activate(button, () => setTheme(document.documentElement.dataset.theme === 'light' ? 'dark' : 'light'));
    slot.title = 'CNC';
    slot.setAttribute('role', 'img');
    slot.setAttribute('aria-label', 'CNC');
    slot.after(button);
  }
  for (const choice of root.querySelectorAll('[data-theme-option]')) {
    activate(choice, () => setTheme(choice.dataset.themeOption));
  }
  updateThemeControls(root, document.documentElement.dataset.theme);

  for (const row of root.querySelectorAll('.fx-table tbody tr')) {
    if (row.closest('.fx-table--tools')) {
      activate(row, () => navigate('tool-detail'), text(row));
    } else if (row.closest('.fx-table--library')) {
      activate(row, () => {
        for (const sibling of row.parentElement.rows) sibling.classList.toggle('is-selected',sibling===row);
      });
    }
  }
  if (page === 'life') connectToolLife(root, navigate);
  if (page === 'tool-library') connectToolLibrary(root, activate, notify);
  const detailTitle = [...root.querySelectorAll('p')].find(p => page==='tool-detail' && text(p)==='T05');
  for (const [name,delta] of [['Previous button',-1],['Next button',1]]) {
    for (const arrow of byName(root,name)) activate(arrow, () => {
      if (!detailTitle) return;
      const number = Number(text(detailTitle).slice(1));
      detailTitle.textContent = 'T'+String(Math.min(99,Math.max(1,number+delta))).padStart(2,'0');
    }, delta<0?'上一把刀具':'下一把刀具');
  }
  connectSearch(root);
  if (page === 'history-settings') connectHistorySettings(root, activate);
  if (page === 'tool-settings') connectToolSettings(root, activate);
  if (page === 'home' || page === 'machine') connectMachinePreview(root, page, navigate, notify);
  if (page==='program' || page==='transfer') connectProgram(root,notify);
}
