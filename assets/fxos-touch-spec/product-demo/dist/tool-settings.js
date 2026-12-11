const offIcon = 'assets/cb271.svg';
const onIcon = 'assets/835f2.svg';
const checklistSelector = '[data-name="Checkbox"], [data-name="基础控件/checkbox/选中"]';
let settings;

const text = node => node.textContent.trim();
const columnKey = label => label.replace(/\s+/g, '');
const previewName = label => ['直径', '刀长'].includes(label) ? '直径刀长' : label;

export function connectToolSettings(root, activate) {
  const options = root.querySelector('[data-tool-settings-options]');
  const preview = root.querySelector('[data-node-id="199:64563"]');
  const defaultPreview = Array.from(preview.children, text);
  const chipTemplate = preview.lastElementChild.cloneNode(true);
  const checkedIcon = options.querySelector('[data-name="基础控件/checkbox/选中"]');
  const selectedContents = [...checkedIcon.children];
  const switches = Array.from(root.querySelectorAll('[data-name="功能开关"] [data-name="Toggle"]'), icon => ({
    id: icon.dataset.nodeId,
    row: icon.parentElement,
    image: icon.querySelector('img')
  }));
  const cards = Array.from(options.firstElementChild.children, card => ({
    card,
    label: text(card.firstElementChild),
    fields: Array.from(card.querySelectorAll(checklistSelector), icon => ({
      id: icon.parentElement.dataset.nodeId,
      row: icon.parentElement,
      icon,
      label: text(icon.parentElement),
      original: [...icon.children],
      initial: icon.dataset.name.endsWith('/选中')
    }))
  }));
  const fields = cards.flatMap(card => card.fields);
  const uncheckedContents = fields.find(field => !field.initial).original;

  function defaultSettings() {
    return {
      switches: Object.fromEntries(switches.map(item => [item.id, item.image.getAttribute('src') === onIcon])),
      fields: Object.fromEntries(fields.map(field => [field.id, field.initial])),
      preview: [...defaultPreview]
    };
  }
  // Capture design defaults before applying edits kept from another visit.
  const defaults = defaultSettings();
  settings ??= structuredClone(defaults);

  preview.classList.add('tool-header-preview');
  preview.parentElement.classList.add('tool-header-preview-row');

  function renderSwitch(item) {
    const active = settings.switches[item.id];
    item.row.setAttribute('aria-checked', String(active));
    item.image.setAttribute('src', active ? onIcon : offIcon);
  }

  function renderField(field) {
    const active = settings.fields[field.id];
    field.row.setAttribute('aria-checked', String(active));
    const template = active === field.initial ? field.original : active ? selectedContents : uncheckedContents;
    field.icon.replaceChildren(...template.map(node => node.cloneNode(true)));
  }

  function renderPreview() {
    preview.replaceChildren();
    for (const label of settings.preview) {
      const chip = chipTemplate.cloneNode(true);
      chip.removeAttribute('data-node-id');
      const caption = chip.querySelector('p');
      caption.removeAttribute('data-node-id');
      caption.textContent = label;
      preview.append(chip);
    }
  }

  function updateFields(entries, select) {
    const changed = new Map();
    for (const field of entries) {
      const current = settings.fields[field.id];
      const next = select(current);
      if (current === next) continue;
      settings.fields[field.id] = next;
      renderField(field);
      const label = previewName(field.label);
      changed.set(columnKey(label), label);
    }
    for (const [key, label] of changed) {
      const active = fields.some(entry => columnKey(previewName(entry.label)) === key && settings.fields[entry.id]);
      const index = settings.preview.findIndex(item => columnKey(item) === key);
      if (active && index === -1) settings.preview.push(label);
      if (!active && index !== -1) settings.preview.splice(index, 1);
    }
    renderPreview();
  }

  for (const item of switches) {
    activate(item.row, () => {
      settings.switches[item.id] = !settings.switches[item.id];
      renderSwitch(item);
    }, text(item.row));
    item.row.setAttribute('role', 'switch');
    renderSwitch(item);
  }

  for (const { card, label, fields: entries } of cards) {
    card.setAttribute('role', 'group');
    card.setAttribute('aria-label', label);
    for (const field of entries) {
      activate(field.row, () => updateFields([field], active => !active), field.label);
      field.row.setAttribute('role', 'checkbox');
      renderField(field);
    }
    const [selectAll, invert] = card.querySelectorAll('[data-name="Select All"]');
    activate(selectAll.parentElement, () => updateFields(entries, () => true), label + '：全选');
    activate(invert.parentElement, () => updateFields(entries, active => !active), label + '：反选');
  }

  const restore = root.querySelector('[data-name="Restore Defaults"]').parentElement;
  activate(restore, () => {
    settings = structuredClone(defaults);
    for (const item of switches) renderSwitch(item);
    for (const field of fields) renderField(field);
    renderPreview();
  }, '恢复默认');
  renderPreview();
}
