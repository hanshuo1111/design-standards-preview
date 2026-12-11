const switchAssets = {
  false: 'assets/cb271.svg',
  true: 'assets/b05bf.svg'
};
let savedSettings;

function textEntry(field, type, label, value) {
  const input = document.createElement('input');
  input.type = type;
  input.value = value;
  input.className = 'downtime-input';
  input.setAttribute('aria-label', label);
  field.classList.add('downtime-field');
  const placeholder = field.querySelector('p');
  if (type === 'time') {
    field.addEventListener('click', event => {
      if (event.target === input) return;
      input.focus();
      if (input.showPicker) input.showPicker();
    });
  } else {
    input.placeholder = '输入停机原因';
  }
  placeholder.replaceWith(input);
  return input;
}

export function connectHistorySettings(root, activate) {
  const content = root.querySelector('[data-name="Settings Content"]');
  const switches = Array.from(
    content.querySelectorAll('img[src="assets/cb271.svg"], img[src="assets/b05bf.svg"]'),
    image => {
      const control = image.parentElement;
      const field = control.parentElement;
      return {
        image, field, id: control.dataset.nodeId,
        label: field.querySelector('p').textContent.trim(),
        initial: image.getAttribute('src') === switchAssets.true
      };
    }
  );
  const addButton = content.querySelector('[data-name="Add Downtime"]').parentElement;
  const rowTemplates = Array.from(
    content.querySelectorAll('[data-name="Remove Downtime"]'),
    icon => icon.parentElement.parentElement
  );
  const defaultRows = rowTemplates.map(row => [...row.querySelectorAll('[data-name="下拉选择框"] p, [data-name="输入框"] p')]
    .map(label => label.textContent.trim()));
  const rowTemplate = rowTemplates[0].cloneNode(true);

  function defaults() {
    return {
      switches: Object.fromEntries(switches.map(({ id, initial }) => [id, initial])),
      rows: defaultRows.map(values => [...values])
    };
  }

  savedSettings ??= defaults();

  function setSwitch(entry, checked) {
    savedSettings.switches[entry.id] = checked;
    entry.field.setAttribute('aria-checked', String(checked));
    entry.image.setAttribute('src', switchAssets[checked]);
  }

  function renderSwitches() {
    for (const entry of switches) setSwitch(entry, savedSettings.switches[entry.id]);
  }

  for (const entry of switches) {
    activate(entry.field, () => setSwitch(entry, !savedSettings.switches[entry.id]), entry.label);
    entry.field.setAttribute('role', 'switch');
  }

  for (const sectionName of ['Display Settings', 'History Display']) {
    const section = content.querySelector('[data-name="' + sectionName + '"]');
    const entries = switches.filter(entry => section.contains(entry.field));
    for (const label of section.querySelectorAll('p')) {
      const action = label.textContent.trim();
      if (action === '全选' || action === '清空') {
        activate(label.parentElement, () => {
          for (const entry of entries) setSwitch(entry, action === '全选');
        }, action);
      }
    }
  }

  function renderRow(values) {
    const row = rowTemplate.cloneNode(true);
    row.dataset.downtimeRow = '';
    row.removeAttribute('data-node-id');
    for (const element of row.querySelectorAll('[data-node-id]')) element.removeAttribute('data-node-id');
    const fields = Array.from(row.querySelectorAll('[data-name="下拉选择框"], [data-name="输入框"]'));
    const labels = ['开始时间', '结束时间', '停机原因'];
    const inputs = fields.map((field, index) => {
      const input = textEntry(field, index === 2 ? 'text' : 'time', labels[index], values[index]);
      input.addEventListener('input', () => { values[index] = input.value; });
      return input;
    });
    const remove = row.querySelector('[data-name="Remove Downtime"]').parentElement;
    activate(remove, () => {
      savedSettings.rows = savedSettings.rows.filter(item => item !== values);
      const next = row.nextElementSibling;
      row.remove();
      (next?.querySelector('input') ?? addButton).focus();
    }, '删除停机时段');
    addButton.before(row);
    return inputs[0];
  }

  function renderRows() {
    for (const row of content.querySelectorAll('[data-downtime-row]')) row.remove();
    for (const item of savedSettings.rows) renderRow(item);
  }

  for (const row of rowTemplates) row.remove();
  activate(addButton, () => {
    const values = ['', '', ''];
    savedSettings.rows.push(values);
    renderRow(values).focus();
  }, '新增停机时段');
  const restore = root.querySelector('[data-name="Restore Defaults"]').parentElement;
  activate(restore, () => {
    savedSettings = defaults();
    renderSwitches();
    renderRows();
  }, '恢复默认');
  renderSwitches();
  renderRows();
}
