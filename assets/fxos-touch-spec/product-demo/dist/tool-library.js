const pocketCount = 24;
const statusNotes = {
  可用: '刀具可用，可选择上方操作。',
  固定刀位: '此刀套使用固定刀位分配。',
  寿命预警: '刀具寿命已预警，请关注刀具状态。',
  空刀套: '当前刀套未安装刀具，对刀和换刀演示不可用。',
  禁用: '此刀套已禁用，对刀和换刀演示不可用。',
  大刀位: '此刀套标记为大刀位。'
};
const actionStates = { 大刀刀套: '大刀位', 固定刀套: '固定刀位', 禁用刀套: '禁用' };
const formatPocket = number => String(number).padStart(2, '0');

export function connectToolLibrary(root, activate, notify) {
  const layout = root.querySelector('[data-name="Tool Layout"]');
  const detail = root.querySelector('.tool-pocket-detail');
  const image = detail.querySelector('img');
  const placeholder = root.querySelector('.tool-pocket-placeholder');
  const pocketHeading = detail.querySelector('h3');
  const subtitle = detail.querySelector('.tool-pocket-identity p');
  const fields = [...detail.querySelectorAll('dd')];
  const note = detail.querySelector('[role="status"]');
  const statuses = new Map([[1, '固定刀位'], [3, '寿命预警'], [5, '空刀套'], [7, '禁用'], [12, '大刀位']]);
  const actions = [...root.querySelectorAll('[data-name="Tool Actions"] > *')].map(element => {
    const label = element.textContent.trim();
    return { element, label, toggle: actionStates[label] };
  });
  const pockets = [];
  let selected = 0;

  function render(number) {
    selected = number;
    detail.hidden = !number;
    placeholder.hidden = !!number;
    detail.parentElement.toggleAttribute('data-pocket-chosen', !!number);
    for (const [index, button] of pockets.entries()) {
      const id = index + 1;
      const state = statuses.get(id) ?? '可用';
      const code = formatPocket(id);
      button.dataset.state = state;
      button.setAttribute('aria-pressed', String(id === number));
      button.setAttribute('aria-label', '刀套 ' + code + '，' + state);
    }

    const state = statuses.get(number) ?? '可用';
    const code = formatPocket(number);
    const empty = state === '空刀套';
    const tool = 'T' + code;
    image.hidden = empty;
    pocketHeading.textContent = '刀套 ' + code;
    subtitle.textContent = empty ? '未安装刀具' : tool + ' · 立铣刀';
    const values = [
      empty ? '—' : tool,
      empty ? '—' : '立铣刀',
      empty ? '—' : (8 + number % 5 * 2).toFixed(3) + ' mm',
      empty ? '—' : (110 + number * .5).toFixed(3) + ' mm',
      '随机',
      state
    ];
    fields.forEach((field, index) => { field.textContent = values[index]; });
    note.textContent = statusNotes[state];

    for (const { element, label, toggle } of actions) {
      const disabled = !number || (!toggle && (empty || state === '禁用'));
      element.setAttribute('aria-disabled', String(disabled));
      element.setAttribute('aria-label', number ? '刀套 ' + code + '：' + label : label);
      element.tabIndex = disabled ? -1 : 0;
      if (toggle) element.setAttribute('aria-pressed', String(state === toggle));
    }
  }

  for (let id = 1; id <= pocketCount; id++) {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.pocket = id;
    const angle = (id - 1) * 2 * Math.PI / pocketCount + Math.PI / 2;
    button.style.left = (46.7 + Math.cos(angle) * 37) + '%';
    button.style.top = (46 + Math.sin(angle) * 41.6) + '%';
    button.addEventListener('click', () => render(id));
    pockets.push(button);
    layout.append(button);
  }

  for (const { element, label, toggle } of actions) {
    element.classList.add('tool-pocket-action');
    if (toggle) element.classList.add('tool-pocket-toggle');
    activate(element, () => {
      if (element.getAttribute('aria-disabled') === 'true') return;
      if (!toggle) {
        notify('T' + formatPocket(selected) + ' ' + label + '演示完成');
        return;
      }
      if (statuses.get(selected) === toggle) statuses.delete(selected);
      else statuses.set(selected, toggle);
      render(selected);
    }, label);
  }
  render(selected);
}
