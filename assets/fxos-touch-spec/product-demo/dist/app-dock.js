// Local-only shortcuts. The launcher and bottom bar are two views of one list.
const initial = ['TMS', '刀具管理', '报警列表', '履历', '程序管理'];
const display = {'刀具管理': '刀具', '报警列表': '报警'};
const catalog = new Map(Object.entries({
  TMS:'5f657.svg',
  机床状态:'4a394.svg', 机床操作:'689a1.svg', 程序管理:'2aa06.svg', 刀具管理:'0f97d.svg',
  报警列表:'ac59b.svg', 任务调度:'18b0e.svg', 履历:'0dbc3.svg', 设备总览:'26c63.svg',
  刀具检查:'94906.svg', 自适应切削:'298b8.svg', 健康管理:'ea984.svg', 撞击保护:'7c227.svg',
  云端协同:'cecc8.svg', 系统设置:'85d1d.svg', 应用商店:'1426b.svg', 浏览器:'faf7f.svg', AI助手:'f7889.svg'
}));
const key = 'fx-os-app-dock-v1';
const caption = el => el.textContent.trim().replace(/\s+/g, ' ');
const barItems = '[data-name^="基础控件/底部导航菜单"]';
const launcherItem = '[data-name$=" Item"]';
const inside = (el, x, y) => {
  if (!el) return false;
  const r = el.getBoundingClientRect();
  return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
};
const icon = id => {
  const img = document.createElement('img');
  img.alt = '';
  img.draggable = false;
  img.src = './assets/' + catalog.get(id);
  img.setAttribute('data-theme-ink', '');
  return img;
};

export function connectAppDock(stage, overlay, { routeFor, navigate, notify, refreshSelection }) {
  let pins = initial.slice();
  try {
    const data = JSON.parse(localStorage.getItem(key));
    if (Array.isArray(data)) {
      pins = [...new Set(data.filter(id => catalog.has(id)))];
    }
  } catch {}

  const toolbars = new WeakMap();
  let footer, rail, track, grid, cards, originals;
  let drag, preventClickUntil = 0;

  function renderBar() {
    if (!track) return;
    const scroll = track.scrollLeft;
    const open = overlay.dataset.screen === 'apps';
    const focused = document.activeElement?.dataset.dockPin;
    const items = pins.map(id => {
      let item = originals.get(id);
      if (!item) {
        item = document.createElement('button');
        item.type = 'button';
        item.dataset.name = '基础控件/底部导航菜单/快捷入口';
        item.dataset.dockCustom = '';
        item.setAttribute('aria-label', display[id] ?? id);
        const name = document.createElement('p');
        name.textContent = display[id] ?? id;
        item.append(icon(id), name);
        item.addEventListener('click', () => {
          const route = routeFor(id);
          if (route) navigate(route);
          else notify('此应用暂未接入原型');
        });
        originals.set(id, item);
      }
      item.dataset.dockPin = id;
      if (open) {
        item.title = '长按拖回应用弹窗可移除';
        item.setAttribute('aria-keyshortcuts', 'Shift+Enter');
        // TMS and the alarm placeholder remain movable without a live destination.
        if (item.getAttribute('aria-disabled') === 'true') {
          item.removeAttribute('aria-disabled');
          item.tabIndex = 0;
          if (!item.hasAttribute('data-dock-no-route')) {
            item.dataset.dockNoRoute = '';
            item.addEventListener('click', () => notify('此应用暂未接入原型'));
            item.addEventListener('keydown', e => {
              if (!e.shiftKey && ['Enter', ' '].includes(e.key)) {
                e.preventDefault();
                item.click();
              }
            });
          }
        }
      } else {
        item.removeAttribute('title');
        item.removeAttribute('aria-keyshortcuts');
      }
      return item;
    });
    rail.toggleAttribute('data-dock-no-pins', items.length === 0);
    track.replaceChildren(...items);
    track.scrollLeft = scroll;
    if (focused && pins.includes(focused)) originals.get(focused)?.focus({preventScroll:true});
    refreshSelection();
  }

  function mountToolbar(screen) {
    const cached = toolbars.get(screen);
    if (cached) {
      ({ footer, rail, track, originals } = cached);
      renderBar();
      return;
    }
    footer = rail = track = originals = null;
    const found = [...screen.querySelectorAll(barItems)].find(el => caption(el) === 'APP');
    if (!found) return;
    rail = found.parentElement;
    footer = rail.closest('[data-name="底部操作栏"],[data-name="Bottom Toolbar"]');
    if (!footer) return;
    footer.dataset.dockFooter = '';
    rail.dataset.dockRail = '';
    originals = new Map([...rail.children].filter(el => el.matches(barItems) && el !== found)
      .map(el => [initial.find(id => (display[id] ?? id) === caption(el)), el]));
    for (const item of originals.values()) item.remove();
    track = document.createElement('div');
    track.className = 'fx-dock-track';
    const divider = rail.querySelector(':scope > [data-name="分割线"]');
    found.before(track);
    if (divider) {
      divider.dataset.dockDivider = '';
      divider.setAttribute('aria-hidden', 'true');
      found.before(divider);
    }
    toolbars.set(screen, { footer, rail, track, originals });
    renderBar();
  }

  function renderLauncher() {
    if (!grid?.isConnected) return;
    for (const [id, card] of cards) card.hidden = pins.includes(id);
    const empty = grid.querySelector('.fx-dock-empty');
    empty.hidden = [...cards.values()].some(card => !card.hidden);
  }

  function mountLauncher() {
    grid = overlay.querySelector('[data-name="Menu Grid"]');
    if (!grid) return;
    grid.classList.add('fx-dock-grid');
    cards = new Map();
    const rows = [...grid.children];
    for (const row of rows) {
      for (const card of row.querySelectorAll(':scope > ' + launcherItem)) {
        const id = caption(card);
        if (!catalog.has(id) || cards.has(id)) continue;
        cards.set(id, card);
        card.dataset.dockApp = id;
        card.title = '长按拖到底部操作栏';
        card.setAttribute('aria-keyshortcuts', 'Shift+Enter');
        if (!routeFor(id)) {
          card.removeAttribute('aria-disabled');
          card.tabIndex = 0;
          card.setAttribute('role','button');
          card.setAttribute('aria-label', id);
          card.addEventListener('click', () => notify('此应用暂未接入原型'));
          card.addEventListener('keydown', e => {
            if (!e.shiftKey && ['Enter', ' '].includes(e.key)) {
              e.preventDefault();
              card.click();
            }
          });
        }
        grid.append(card);
      }
      row.remove();
    }
    const hint = document.createElement('p');
    hint.id = 'fx-dock-hint';
    hint.className = 'fx-dock-hint';
    hint.textContent = '长按应用拖到底部操作栏，拖回这里可移除';
    grid.parentElement.append(hint);
    grid.parentElement.setAttribute('aria-describedby', hint.id);
    const empty = document.createElement('p');
    empty.className = 'fx-dock-empty';
    empty.textContent = '应用都已放在底部操作栏';
    grid.append(empty);
    renderLauncher();
    renderBar();
  }

  function clearLauncher() {
    finishDrag();
    grid = null;
    cards = null;
    // Leave the mounted footer untouched: the sheet may be opening on this same page.
    for (const item of track?.querySelectorAll('[data-dock-pin]') ?? []) {
      item.removeAttribute('title');
      item.removeAttribute('aria-keyshortcuts');
    }
  }

  function change(id, add, clientX, focus) {
    if (add === pins.includes(id) || !catalog.has(id) || !track) return;
    if (add) {
      const next = clientX == null ? -1 : [...track.children].findIndex(el => {
        const r = el.getBoundingClientRect();
        const range = track.getBoundingClientRect();
        return r.right >= range.left && r.left <= range.right && clientX < r.left + r.width / 2;
      });
      pins.splice(next < 0 ? pins.length : next, 0, id);
    } else {
      pins = pins.filter(pin => pin !== id);
    }
    try { localStorage.setItem(key, JSON.stringify(pins)); } catch {}
    renderBar();
    renderLauncher();
    if (add) {
      const item = originals.get(id);
      const bounds = item.getBoundingClientRect(), view = track.getBoundingClientRect();
      const scale = view.width / track.clientWidth || 1;
      if (bounds.right > view.right) track.scrollLeft += (bounds.right - view.right) / scale;
      else if (bounds.left < view.left) track.scrollLeft -= (view.left - bounds.left) / scale;
      if (focus) item.focus({preventScroll:true});
    } else if (focus) cards?.get(id)?.focus({preventScroll:true});
  }

  function targetFor(state, x, y) {
    if (overlay.dataset.screen !== 'apps') return false;
    return inside(state.add ? footer : grid?.parentElement, x, y);
  }
  function paint(state, x, y) {
    state.ghost.style.left = x + 'px';
    state.ghost.style.top = y + 'px';
    const valid = targetFor(state,x,y);
    footer?.classList.toggle('fx-dock-target', state.add && valid);
    grid?.parentElement?.classList.toggle('fx-dock-target', !state.add && valid);
  }
  function finishDrag() {
    if (!drag) return;
    clearTimeout(drag.timer);
    drag.ghost?.remove();
    drag.source.removeAttribute('data-dock-dragging');
    footer?.classList.remove('fx-dock-target');
    grid?.parentElement?.classList.remove('fx-dock-target');
    const active = drag;
    drag = null;
    if (active.source.hasPointerCapture(active.pointer)) active.source.releasePointerCapture(active.pointer);
  }

  const gestureItem = '[data-dock-app], [data-dock-pin]';
  const overGesture = event => overlay.dataset.screen === 'apps' &&
    Boolean(drag || event.target.closest?.(gestureItem));

  // The gesture must opt out before WebKit or Chromium start image callout,
  // selection or native drag; preserve normal scrolling outside these tiles.
  for (const type of ['touchstart', 'touchmove', 'touchend']) {
    stage.addEventListener(type, event => {
      if (event.touches.length <= 1 && event.cancelable && overGesture(event)) event.preventDefault();
    }, { capture: true, passive: false });
  }
  for (const type of ['contextmenu', 'selectstart', 'dragstart']) {
    stage.addEventListener(type, event => {
      if (overGesture(event)) event.preventDefault();
    }, true);
  }

  stage.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    preventClickUntil = 0;
    if (overlay.dataset.screen !== 'apps') return;
    const source = event.target.closest('[data-dock-app], [data-dock-pin]');
    if (!source || source.hidden) return;
    event.preventDefault();
    finishDrag();
    const state = {
      source, add: source.hasAttribute('data-dock-app'), id: source.dataset.dockApp ?? source.dataset.dockPin,
      pointer: event.pointerId, x:event.clientX, y:event.clientY
    };
    drag = state;
    source.setPointerCapture(event.pointerId);
    state.timer = setTimeout(() => {
      if (drag !== state || !source.isConnected) return;
      state.ghost = document.createElement('div');
      state.ghost.className = 'fx-dock-ghost';
      state.ghost.setAttribute('aria-hidden','true');
      const label = document.createElement('span');
      label.textContent = display[state.id] ?? state.id;
      state.ghost.append(icon(state.id), label);
      document.body.append(state.ghost);
      source.dataset.dockDragging = '';
      paint(state, state.x, state.y);
    }, 420);
  });

  stage.addEventListener('pointermove', event => {
    if (!drag || drag.pointer !== event.pointerId) return;
    if (drag.ghost) paint(drag, event.clientX, event.clientY);
    else if (Math.hypot(event.clientX - drag.x, event.clientY - drag.y) > 11) {
      preventClickUntil = performance.now() + 600;
      finishDrag();
    }
  });

  stage.addEventListener('pointerup', event => {
    if (!drag || drag.pointer !== event.pointerId) return;
    const state = drag;
    const dropped = state.ghost && targetFor(state,event.clientX,event.clientY);
    if (state.ghost) preventClickUntil = performance.now() + 600;
    finishDrag();
    if (dropped) change(state.id, state.add, event.clientX, false);
    else if (!state.ghost && event.pointerType === 'touch' &&
             inside(state.source, event.clientX, event.clientY)) {
      preventClickUntil = performance.now() + 600;
      state.source.click();
    }
  });
  stage.addEventListener('pointercancel', finishDrag);
  stage.addEventListener('lostpointercapture', event => {
    if (drag?.pointer === event.pointerId) finishDrag();
  });
  stage.addEventListener('click', event => {
    if (!event.detail || performance.now() >= preventClickUntil) return;
    preventClickUntil = 0;
    event.preventDefault();
    event.stopImmediatePropagation();
  }, true);
  stage.addEventListener('keydown', event => {
    if (overlay.dataset.screen !== 'apps' || event.key !== 'Enter' || !event.shiftKey) return;
    const { dockApp, dockPin } = event.target.dataset;
    if (!dockApp && !dockPin) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    change(dockApp ?? dockPin, Boolean(dockApp), null, true);
  }, true);

  return { mountToolbar, mountLauncher, clearLauncher };
}
