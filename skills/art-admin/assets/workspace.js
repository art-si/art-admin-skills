'use strict'
const $ = (s) => document.querySelector(s)
const text = {
  path: ['平台管理 / 应用管理', 'Platform / Applications'],
  title: ['应用管理', 'Applications'],
  lead: [
    '查看应用开放状态，维护应用说明。',
    'Review availability and update application descriptions.'
  ],
  cards: ['卡片', 'Cards'],
  rows: ['表格', 'Table'],
  query: ['应用名称', 'Application'],
  placeholder: ['名称或简称', 'Name or code'],
  status: ['移动端', 'Mobile access'],
  all: ['全部状态', 'All states'],
  on: ['已开放', 'Available'],
  off: ['隐藏', 'Hidden'],
  total: ['当前目录', 'Directory'],
  reset: ['重置', 'Reset'],
  action: ['操作', 'Action'],
  desc: ['应用说明', 'Description'],
  editor: ['编辑应用', 'Edit application'],
  edit: ['编辑', 'Edit'],
  hint: ['最多输入 120 个字符。', 'Up to 120 characters.'],
  save: ['保存修改', 'Save changes'],
  cancel: ['取消', 'Cancel'],
  close: ['关闭', 'Close'],
  required: ['请填写应用说明。', 'Enter a description.'],
  saved: ['已保存修改', 'Changes saved'],
  note: [
    'Pro 应用目录节选 · 离线编辑，刷新恢复',
    'Pro directory excerpt · Offline edits reset on reload'
  ],
  empty: ['没有匹配的应用，请重置条件。', 'No matches. Reset the filters to see all applications.'],
  dark: ['深色', 'Dark'],
  light: ['浅色', 'Light'],
  view: ['显示方式', 'View mode'],
  table: ['应用列表', 'Application list'],
  discard: ['放弃未保存的修改？', 'Discard unsaved changes?']
}
const apps = [
  [
    'TMS',
    '运输管理',
    'Transport',
    '智慧运输管理系统',
    'Smart transport management',
    'blue',
    'M2 5h12v12H8m-5 0H2V5m12 4h4l4 5v3h-2m-4 0h-2M4 18a2 2 0 1 0 4 0 2 2 0 1 0-4 0m12 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0'
  ],
  [
    'WMS',
    '仓储管理',
    'Warehouse',
    '仓库、库存与仓内作业管理',
    'Warehouses, inventory and operations',
    'ok',
    'M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5m-9 5v10M8 4.5l9 5'
  ],
  [
    'FMS',
    '财务管理',
    'Finance',
    '财务管理系统',
    'Financial management',
    'paused',
    'M21 7H5a2 2 0 0 1 0-4h13v4M3 5v14a2 2 0 0 0 2 2h16V7m0 5h-6v4h6'
  ],
  [
    'HR',
    '人力资源管理',
    'Human resources',
    '人力资源管理系统',
    'Human resources management',
    'violet',
    'M3 21v-2a6 6 0 0 1 12 0v2M5 7a4 4 0 1 0 8 0 4 4 0 1 0-8 0M16 4a3 3 0 0 1 0 6m1 4a5 5 0 0 1 4 5v2'
  ],
  [
    'MES',
    '生产管理',
    'Production',
    '生产执行、工艺与制造协同',
    'Production, processes and manufacturing coordination',
    'brand',
    'M3 21V4h4v8l7-4v4l7-4v13zM7 17h1m4 0h1m4 0h1'
  ],
  [
    'DOC',
    '官方文档',
    'Documentation',
    '官方文档、使用指南与技术支持',
    'Documentation, user guides and support',
    'blue',
    'M4 3h16v18H4zM9 3v18M12 8h5m-5 5h5'
  ]
].map(([id, cn, en, a, b, tone, path]) => ({
  id,
  name: [cn, en],
  desc: [a, b],
  tone,
  path,
  state: id === 'DOC' ? 'off' : 'on'
}))
let lang = navigator.language.startsWith('zh') ? 0 : 1
let view = 'cards'
let editing
const root = document.documentElement
root.dataset.theme = matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light'
const t = (key) => text[key][lang]
const dialog = $('dialog')
const desc = $('#desc')
function identity(app) {
  const el = document.createElement('div')
  el.className = 'identity'
  // Only local constants enter this template. User input is always text.
  el.innerHTML =
    '<span aria-hidden="true" class="icon" style="--tone:var(--' +
    app.tone +
    ')"><svg viewBox="0 0 24 24"><path d="' +
    app.path +
    '"/></svg></span><div><strong>' +
    app.name[lang] +
    '</strong><small>' +
    app.id +
    '</small></div>'
  return el
}
function render() {
  const q = $('#search').value.trim().toLowerCase()
  const state = $('#status').value
  const items = apps.filter(
    (a) =>
      (state === 'all' || a.state === state) &&
      (a.id + ' ' + a.name.join(' ')).toLowerCase().includes(q)
  )
  $('#count').textContent = lang
    ? items.length + ' of ' + apps.length
    : '显示 ' + items.length + ' / ' + apps.length + ' 个应用'
  const result = $('#result')
  result.replaceChildren()
  if (!items.length) {
    const msg = document.createElement('p')
    msg.className = 'empty'
    msg.textContent = t('empty')
    result.append(msg)
    return
  }
  const cards = view === 'cards'
  const list = document.createElement('div')
  list.className = cards ? 'cards' : 'table-wrap'
  if (!cards) {
    list.tabIndex = 0
    list.setAttribute('role', 'region')
    list.setAttribute('aria-label', t('table'))
    list.innerHTML =
      '<table aria-label="' +
      t('table') +
      '"><thead><tr>' +
      ['query', 'desc', 'status', 'action']
        .map((key) => '<th scope="col">' + t(key) + '</th>')
        .join('') +
      '</tr></thead><tbody></tbody></table>'
  }
  for (const item of items) {
    const el = document.createElement(cards ? 'article' : 'tr')
    el.innerHTML = cards
      ? '<div></div><p></p><div class="card-bottom"><span></span><button class="edit"></button></div>'
      : '<td></td><td></td><td><span></span></td><td><button class="edit"></button></td>'
    el.children[0].append(identity(item))
    el.children[1].textContent = item.desc[lang]
    const badge = el.children[2].querySelector('span')
    badge.className = 'badge ' + item.state
    badge.textContent = t(item.state)
    const edit = el.querySelector('button')
    edit.dataset.id = item.id
    edit.textContent = t('edit')
    edit.setAttribute('aria-label', t('edit') + ' ' + item.name[lang])
    edit.onclick = () => openEditor(item)
    ;(cards ? list : list.querySelector('tbody')).append(el)
  }
  result.append(list)
}
function localize() {
  root.lang = lang ? 'en' : 'zh-CN'
  document.title = 'Art Admin · ' + t('title')
  document.querySelectorAll('[data-t]').forEach((e) => (e.textContent = t(e.dataset.t)))
  $('#search').placeholder = t('placeholder')
  $('#lang').textContent = lang ? '中文' : 'EN'
  $('#theme').textContent = t(root.dataset.theme === 'dark' ? 'light' : 'dark')
  $('#modes').setAttribute('aria-label', t('view'))
  $('#close').setAttribute('aria-label', t('close'))
  $('#metrics').innerHTML = ['total', 'on', 'off']
    .map(
      (key) =>
        '<div><dt>' +
        t(key) +
        '</dt><dd>' +
        apps.filter((a) => key === 'total' || a.state === key).length +
        '</dd></div>'
    )
    .join('')
  $('#notice').textContent = ''
  render()
}
function openEditor(item) {
  editing = item
  $('#identity').replaceChildren(identity(item))
  desc.value = item.desc[lang]
  $('#error').textContent = ''
  desc.removeAttribute('aria-invalid')
  dialog.showModal()
  desc.focus()
}
function dismiss() {
  if (desc.value === editing.desc[lang] || window.confirm(t('discard'))) dialog.close()
}
dialog.oncancel = (e) => {
  e.preventDefault()
  dismiss()
}
$('#close').onclick = $('#cancel').onclick = dismiss
$('#form').onsubmit = (e) => {
  e.preventDefault()
  if (!desc.value.trim()) {
    $('#error').textContent = t('required')
    desc.setAttribute('aria-invalid', 'true')
    desc.focus()
    return
  }
  editing.desc[lang] = desc.value.trim()
  dialog.close()
  render()
  document.querySelector('[data-id="' + editing.id + '"]').focus({ preventScroll: true })
  $('#notice').textContent = editing.name[lang] + ' · ' + t('saved')
}
$('#lang').onclick = () => {
  lang = 1 - lang
  localize()
}
$('#theme').onclick = () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'
  $('#theme').textContent = t(root.dataset.theme === 'dark' ? 'light' : 'dark')
}
$('#search').oninput = $('#status').onchange = () => {
  $('#notice').textContent = ''
  render()
}
$('#reset').onclick = () => {
  $('#search').value = ''
  $('#status').value = 'all'
  $('#notice').textContent = ''
  render()
  $('#search').focus()
}
document.querySelectorAll('[data-view]').forEach(
  (button) =>
    (button.onclick = () => {
      view = button.dataset.view
      document
        .querySelectorAll('[data-view]')
        .forEach((b) => b.setAttribute('aria-pressed', String(b === button)))
      render()
    })
)
localize()
