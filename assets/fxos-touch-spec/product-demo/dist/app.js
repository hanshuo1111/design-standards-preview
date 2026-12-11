import { connectAppDock } from './app-dock.js?v=warm-home';
import { connectUiSize } from './ui-size.js?v=bar-scope';
import { prepareMobileScreen, prepareMobileOverlay, updateMobileRegions } from './mobile.js?v=ipad-figma-layout';
import { connectScreen, refreshSegmentColors, updateThemeControls, updateBottomNavigation, bottomNavigationLabel, launcherRoute } from './interactions.js?v=warm-home';

const initialTheme = new URLSearchParams(location.search).get('theme');
let savedTheme;
try { savedTheme = localStorage.getItem('fx-os-theme'); } catch {}
document.documentElement.dataset.theme = (initialTheme ?? savedTheme) === 'light' ? 'light' : 'dark';

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  refreshSegmentColors(stage);
  updateThemeControls(stage, theme);
  for (const image of stage.querySelectorAll('img[data-light-src]')) {
    image.setAttribute('src', theme === 'light' ? image.dataset.lightSrc : image.dataset.darkSrc);
  }
  for (const frame of stage.querySelectorAll('.machine-web-viewer')) {
    frame.contentWindow?.postMessage({type: 'fx-theme', theme}, location.origin);
  }
  try { localStorage.setItem('fx-os-theme', theme); } catch {}
  const url = new URL(location.href);
  if (url.searchParams.has('theme')) {
    url.searchParams.set('theme', theme);
    history.replaceState(null, '', url);
  }
}

const stage = document.querySelector('#stage');
let screen = document.querySelector('#screen');
let homeScreen;
const overlay = document.querySelector('#overlay');
const feedback = document.querySelector('#feedback');
const uiSize = connectUiSize(stage);
const pages = new Map(await fetch('./screens.json').then(response => response.json()));
const overlays = new Map([
  ['apps', { selector: '[data-node-id="206:19516"]', fallback: 'machine' }],
  ['status', { selector: '[data-node-id="158:12787"]', fallback: 'home' }],
  ['program-popup', { selector: '[data-node-id="199:66481"]', fallback: 'home' }],
  ['messages', { selector: '[data-node-id="199:66524"]', fallback: 'home' }],
  ['tool-detail', { selector: '.fig-slot[data-name="通知区 · 右侧抽屉"]', fallback: 'tools' }]
]);
const fragments = new Map();
let revision = 0;
let noticeTimer;
let overlayTrigger;
const dock = connectAppDock(stage, overlay, {
  routeFor: launcherRoute, navigate, notify, refreshSelection: syncBottomNavigation
});

function syncBottomNavigation() {
  const page = screen.dataset.screen;
  updateBottomNavigation(screen, overlay.dataset.screen === 'apps' ? 'APP' : bottomNavigationLabel(page), page);
}


function resize() {
  const designWidth = 1920;
  const desktopHeight = 1080;
  const width = document.documentElement.clientWidth || innerWidth;
  const viewport = window.visualViewport;
  const height = viewport && Math.abs(viewport.scale - 1) < .01 ? viewport.height : innerHeight;
  const scale = Math.min(width / designWidth, height / desktopHeight);
  const landscape = width >= height;
  const canvasHeight = landscape ? height / scale : desktopHeight;
  stage.style.setProperty('--stage-scale', scale);
  stage.style.setProperty('--stage-height', canvasHeight + 'px');
  stage.style.setProperty('--stage-extra-height', (canvasHeight - desktopHeight) + 'px');
  updateMobileRegions(screen);
}

function notify(message) {
  clearTimeout(noticeTimer);
  feedback.textContent = message;
  feedback.hidden = false;
  noticeTimer = setTimeout(() => { feedback.hidden = true; }, 2400);
}

function route() {
  const [requested, query] = location.hash.slice(1).split('?');
  if (requested === 'apps-full') {
    history.replaceState(null, '', '#home?overlay=apps');
    return { page: 'home', layer: 'apps' };
  }
  const params = new URLSearchParams(query);
  const layer = params.get('overlay');
  if (layer === 'messages' && params.get('alarm') === '1') {
    const page = pages.has(requested) ? requested : 'home';
    history.replaceState(null, '', '#' + page);
    return { page, layer: null };
  }
  if (overlays.has(requested)) {
    return { page: overlays.get(requested).fallback, layer: requested };
  }
  return {
    page: pages.has(requested) ? requested : 'home',
    layer: overlays.has(layer) ? layer : null
  };
}

function closeOverlay() {
  const { page, layer } = route();
  if (!layer) return;
  history.replaceState(null, '', '#' + page);
  showScreen();
}

function navigate(target) {
  if (!pages.has(target)) return;
  const { page, layer } = route();
  if (layer === target) {
    closeOverlay();
  } else if (overlays.has(target)) {
    if (!layer) overlayTrigger = document.activeElement;
    location.hash = page + '?overlay=' + target;
  } else {
    location.hash = target;
  }
}

async function loadFragment(page) {
  if (!fragments.has(page)) {
    const response = await fetch('./screens/' + page + '.html', { cache: 'no-cache' });
    if (!response.ok) throw new Error('HTTP ' + response.status);
    fragments.set(page, await response.text());
  }
  const fragment = document.createElement('template');
  fragment.innerHTML = fragments.get(page);
  for (const image of fragment.content.querySelectorAll('img[data-light-src]')) {
    image.dataset.darkSrc = image.getAttribute('src');
    if (document.documentElement.dataset.theme === 'light') image.setAttribute('src', image.dataset.lightSrc);
  }
  return fragment.content;
}

function clearOverlay(restoreFocus) {
  dock.clearLauncher();
  overlay.replaceChildren();
  delete overlay.dataset.screen;
  if (restoreFocus && overlayTrigger?.isConnected) overlayTrigger.focus({ preventScroll: true });
  overlayTrigger = undefined;
}

function mountOverlay(fragment, layer) {
  dock.clearLauncher();
  const panel = fragment.querySelector(overlays.get(layer).selector);
  if (!panel) throw new Error('Overlay panel missing: ' + layer);
  if (layer === 'status') {
    for (const child of panel.querySelectorAll(':scope > [data-name]:not([data-name="Frame"])')) child.remove();
  }
  overlay.replaceChildren(panel);
  overlay.dataset.screen = layer;
  if (layer !== 'status') {
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', pages.get(layer));
    panel.tabIndex = -1;
    panel.focus({ preventScroll: true });
  }
  connectScreen(overlay, layer, { navigate, notify, closeOverlay, setTheme });
  prepareMobileOverlay(overlay, layer, closeOverlay);
  if (layer === 'apps') dock.mountLauncher();
}

function switchMountedPage(page, background) {
  clearOverlay(false);
  if (page === 'home' && homeScreen && screen !== homeScreen) {
    screen.remove();
    screen = homeScreen;
    screen.id = 'screen';
    screen.hidden = false;
  } else {
    if (screen === homeScreen && page !== 'home') {
      homeScreen.hidden = true;
      homeScreen.querySelector('[data-machine-home-expand][aria-expanded="true"]')?.click();
      homeScreen.removeAttribute('id');
      setMachineFrameActive(homeScreen, false);
      screen = document.createElement('div');
      screen.id = 'screen';
      overlay.before(screen);
    }
    screen.replaceChildren(background);
    screen.dataset.screen = page;
    if (page === 'home') homeScreen = screen;
    const hasViewer = page === 'home' || page === 'machine';
    // Moving a live iframe into the layout wrapper would navigate it again.
    if (hasViewer) prepareMobileScreen(screen, page);
    connectScreen(screen, page, { navigate, notify, closeOverlay, setTheme });
    if (!hasViewer) prepareMobileScreen(screen, page);
  }
  dock.mountToolbar(screen);
  updateMobileRegions(screen);
  if (page === 'home') setMachineFrameActive(screen, true);
}

function setMachineFrameActive(host, active) {
  for (const frame of host.querySelectorAll('.machine-web-viewer')) {
    frame.contentWindow?.postMessage({type: 'fx-machine-activity', active}, location.origin);
  }
}

async function showScreen() {
  const { page, layer } = route();
  const replacingPage = screen.dataset.screen !== page;
  const currentRevision = ++revision;
  try {
    const [background, panel] = await Promise.all([
      replacingPage && !(page === 'home' && homeScreen) ? loadFragment(page) : null,
      layer && (replacingPage || overlay.dataset.screen !== layer) ? loadFragment(layer) : null
    ]);
    if (currentRevision !== revision) return;
    if (replacingPage) switchMountedPage(page, background);
    if (panel) mountOverlay(panel, layer);
    else if (!layer && overlay.dataset.screen) clearOverlay(true);
    syncBottomNavigation();
    // Measure only the middle of the screen. The status popover is an
    // extension of the top bar, not a content panel.
    const sizeRegions = background
      ? [...screen.querySelectorAll(':scope > :first-child > :is(.mobile-content, .mobile-sidebar)')]
      : [];
    if (panel && layer !== 'status') sizeRegions.push(overlay);
    if (sizeRegions.length) uiSize.measure(...sizeRegions);
    document.title = 'FX OS · ' + (layer ? pages.get(layer) : page === 'home' ? '首页' : pages.get(page));
  } catch (error) {
    if (currentRevision === revision) notify('页面加载失败，请刷新后重试');
    console.error(error);
  }
}

addEventListener('resize', resize);
window.visualViewport?.addEventListener('resize', resize);
addEventListener('hashchange', showScreen);
addEventListener('keydown', event => {
  if (event.key !== 'Escape' || event.defaultPrevented) return;
  const { page, layer } = route();
  if (layer) {
    closeOverlay();
  } else if (page === 'home') {
    const expand = screen.querySelector('[data-machine-home-expand][aria-expanded="true"]');
    if (expand) {
      expand.click();
      expand.focus({preventScroll: true});
    }
  } else if (page === 'machine') {
    navigate('home');
  }
});
resize();
await showScreen();
