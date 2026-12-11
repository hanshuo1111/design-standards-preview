// The responsive view uses the same controls and state as the desktop view.
const headerSelector = '[data-name="顶部状态栏"], [data-node-id="144:10709"], [data-node-id="155:11126"]';
const footerSelector = '[data-name="底部操作栏"], [data-name="Bottom Toolbar"]';

function wrap(elements, className) {
  if (!elements.length) return;
  const wrapper = document.createElement('div');
  wrapper.className = className;
  elements[0].before(wrapper);
  wrapper.append(...elements);
  return wrapper;
}

function scrollRegion(element, label, showHint = true) {
  if (!element) return;
  const region = wrap([element], 'mobile-scroll-region');
  region.dataset.scrollLabel = label;
  if (showHint) {
    const hint = document.createElement('p');
    hint.className = 'mobile-scroll-hint';
    hint.textContent = label;
    hint.setAttribute('aria-hidden', 'true');
    region.prepend(hint);
  }
}

export function prepareMobileScreen(screen, page) {
  const canvas = screen.firstElementChild;
  const content = [];
  for (const child of canvas.children) {
    if (child.matches(headerSelector)) child.classList.add('mobile-header');
    else if (child.matches(footerSelector)) child.classList.add('mobile-footer');
    else if (child.matches('[data-name$="侧栏"]')) {
      child.classList.add('mobile-sidebar');
      const sidebar = child.matches('.fig-slot') ? child.firstElementChild : child;
      const track = sidebar.firstElementChild;
      const items = track?.querySelector('[data-name="默认"],[data-name="选中"]')?.parentElement ?? track;
      track?.classList.add('mobile-sidebar-track');
      items?.classList.add('mobile-sidebar-items');
    } else content.push(child);
  }
  const body = wrap(content, 'mobile-content');
  if (!body) return;

  const byId = id => body.querySelector('[data-node-id="199:' + id + '"]');
  const byName = name => body.querySelector('[data-name="' + name + '"]');
  if (page === 'machine') wrap([byId('61726')], 'mobile-machine-image');

  for (const list of body.querySelectorAll('[data-name="列表"]')) {
    if (list.parentElement.closest('[data-name="列表"]')) continue;
    scrollRegion(list, '横向滑动查看完整表格');
  }
  const extraRegions = {
    device: [['62921', '横向滑动查看完整网络图表']],
    'tool-editor': [['63827', '横向滑动查看刀具信息']]
  };
  for (const [id, label] of extraRegions[page] ?? []) scrollRegion(byId(id), label);
  if (page === 'tool-editor') {
    const details = byName('Tool Content');
    const list = details?.firstElementChild;
    if (list && !list.querySelector('.mobile-scroll-region')) scrollRegion(list, '横向滑动查看完整表格');
  }
  if (page === 'program' || page === 'transfer') {
    for (const list of body.querySelectorAll('[data-name="文件列表"]')) {
      scrollRegion(list, '文件列表', false);
    }
  }
}

export function prepareMobileOverlay(overlay, layer, closeOverlay) {
  if (layer !== 'apps') return;
  const close = document.createElement('button');
  close.className = 'mobile-overlay-close';
  close.setAttribute('aria-label', '关闭应用浮窗');
  close.textContent = '×';
  close.addEventListener('click', closeOverlay);
  overlay.firstElementChild.prepend(close);
}

const compactLayout = matchMedia('not all');
const tabletLayout = matchMedia('not all');

const tabletLandscape = matchMedia('not all');

export function updateMobileRegions(screen) {
  if (compactLayout.matches) {
    const cardWidth = Math.max(0, screen.clientWidth - 16);
    const dashboardWidth = tabletLayout.matches ? 1270 : 632;
    const availableWidth = tabletLandscape.matches ? (cardWidth - 8) * 2 / 3 : cardWidth;
    screen.style.setProperty('--mobile-card-scale', Math.min(1, availableWidth / dashboardWidth));
  }
  for (const region of screen.querySelectorAll('.mobile-scroll-region')) {
    if (compactLayout.matches) {
      region.tabIndex = 0;
      region.setAttribute('role', 'region');
      region.setAttribute('aria-label', region.dataset.scrollLabel);
    } else {
      region.removeAttribute('tabindex');
      region.removeAttribute('role');
      region.removeAttribute('aria-label');
    }
  }
}
