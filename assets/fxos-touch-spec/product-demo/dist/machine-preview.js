const imageSelector = '[data-name="CNC-render-16x9-4K 1"]';
const modelName = 'CMX 1100 V';

export function connectMachinePreview(root, page, navigate, notify) {
  const home = page === 'home';
  const image = root.querySelector(imageSelector);
  const card = home ? image.parentElement : image;
  const dashboard = home ? card.parentElement : null;
  const coordinates = dashboard?.querySelector(':scope > [data-name="Axis coordinates panel"]');
  if (home) card.id = 'fx-home-machine-preview';
  const title = home
    ? card.querySelector('[data-name="Machine name panel"]')
    : root.querySelector('[data-name="机床型号与查看工具"]');
  const frame = document.createElement('iframe');
  frame.className = 'machine-web-viewer';
  frame.title = modelName + ' 交互式机床';
  frame.src = './machine-viewer/index.html?embed=1&v=quick-view&theme=' + document.documentElement.dataset.theme + (home ? '&surface=dashboard' : '');
  if (!home) frame.allow = 'fullscreen';
  frame.addEventListener('load', () => {
    frame.contentWindow.postMessage({ type: 'fx-theme', theme: document.documentElement.dataset.theme }, location.origin);
    frame.contentWindow.postMessage({ type: 'fx-machine-activity', active: !frame.closest('[hidden]') }, location.origin);
  });

  if (home) image.replaceWith(frame);
  else card.replaceChildren(frame, title);
  card.classList.add('machine-web-card');
  title.classList.add('machine-viewer-title');
  title.querySelector('p').textContent = modelName;
  title.querySelector('[data-name="Machine status indicator"], [data-name="Navigation Icons"]').remove();

  function control(command) {
    frame.contentWindow.postMessage({ type: 'fx-machine-control', command }, location.origin);
  }

  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement === card) await document.exitFullscreen();
      else await card.requestFullscreen();
    } catch {
      notify('当前浏览器无法进入全屏');
    }
  }

  const toolbar = document.createElement('div');
  toolbar.className = 'machine-viewer-toolbar';
  toolbar.setAttribute('role', 'group');
  toolbar.setAttribute('aria-label', '机床视图控制');
  const actions = [
    [home ? '展开模型' : '全屏／退出全屏', '7e111.svg', home ? toggleDashboardModel : toggleFullscreen],
    ['放大机床', '28ef7.svg', () => control('zoom-in')],
    ['缩小机床', '876d5.svg', () => control('zoom-out')],
    ['复位视角', 'machine-reset.svg', () => control('fit')]
  ];
  function toggleDashboardModel(event) {
    const expanded = dashboard.classList.toggle('fx-dashboard-model-expanded');
    if (coordinates) coordinates.inert = expanded;
    const button = event.currentTarget;
    const label = expanded ? '收起模型' : '展开模型';
    button.setAttribute('aria-expanded', String(expanded));
    button.setAttribute('aria-label', label);
    button.title = label;
    button.querySelector('img').src = expanded ? './assets/machine-collapse.svg' : './assets/7e111.svg';
  }

  for (const [label, icon, action] of actions) {
    const button = document.createElement('button');
    button.type = 'button';
    button.title = label;
    button.setAttribute('aria-label', label);
    if (action === toggleDashboardModel) {
      button.dataset.machineHomeExpand = '';
      button.setAttribute('aria-expanded', 'false');
      button.setAttribute('aria-controls', card.id);
    }
    const iconImage = document.createElement('img');
    iconImage.src = './assets/' + icon;
    iconImage.alt = '';
    button.append(iconImage);
    button.addEventListener('click', action);
    toolbar.append(button);
  }
  card.append(toolbar);

  if (home) {
    const details = document.createElement('button');
    details.type = 'button';
    const name = title.querySelector('p');
    details.className = name.className + ' machine-details-link';
    details.textContent = modelName;
    details.setAttribute('aria-label', '展开机床画面');
    details.addEventListener('click', () => navigate('machine'));
    name.replaceWith(details);
  }
}
