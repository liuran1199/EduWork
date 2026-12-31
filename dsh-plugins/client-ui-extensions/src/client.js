import React, { useEffect, useState, useSyncExternalStore } from 'react'
import { Button, Switch } from '@deepseek-ai/dsh-client-ui-primitives'
import { ExtensionsController } from './controller.js'
import { extensionPacks, groupedRows } from '../lib/catalog.js'
import { NS, copy } from '../lib/strings.js'
export const CONFIG_SLOT = 'eduwork.extensions.config'
const h = React.createElement
export const inject = ['slots', 'locale', 'remote', 'remote.pluginManager']

function packInfo(state, pack) {
  const rows = pack.extensions.map(name => state.rows.find(row => row.name === name)).filter(Boolean)
  return { rows, enabled: rows.filter(row => row.enabled).length, canEnable: rows.some(row => !row.enabled && !row.error && !row.readOnlyReason) }
}
function pluginDiagnostics(state) {
  const lines = state.rows.map(row => `${row.name} ${row.version ?? ''} ${row.enabled ? 'enabled' : 'disabled'}${row.error ? ' error' : ''}`.trim())
  return ['JDwork plugin diagnostics (no conversation or credentials)', ...lines, ...(state.error ? [`page error: ${state.error}`] : [])].join('\n')
}
function Extensions({ controller, configRegistry, resolveText, t, renderSlot }) {
  const state = useSyncExternalStore(controller.subscribe, controller.getSnapshot)
  const [open, setOpen] = useState(null)
  const [copied, setCopied] = useState(null)
  useSyncExternalStore(configRegistry.subscribe, configRegistry.getSnapshot)
  useEffect(() => { void controller.refresh() }, [controller])
  const copyDiagnostics = async () => {
    try { await navigator.clipboard.writeText(pluginDiagnostics(state)); setCopied('copied') }
    catch { setCopied('copyFailed') }
  }
  const packs = extensionPacks.map(pack => ({ pack, ...packInfo(state, pack) })).filter(item => item.rows.length > 0)
  const groupKey = { tools: 'groupTools', connectors: 'groupConnectors', market: 'groupMarket' }
  const groups = groupedRows(state.rows).map(group => group.group === 'tools'
    ? { group: group.group, rows: [...state.builtinRows.map(row => ({ ...row, builtin: true })), ...group.rows] }
    : group).filter(group => group.rows.length > 0)
  return h('section', { className: 'eduwork-extensions', 'aria-label': t('title'), 'aria-busy': state.busy || state.loading },
    h('div', { className: 'eduwork-extensions-intro' }, h('p', null, t('intro')), h(Button, { disabled: state.busy || state.loading, onClick: () => controller.refresh() }, t('refresh'))),
    state.error && h('p', { role: 'alert' }, t(state.error)),
    (state.notice || state.busy || state.loading) && h('p', { role: 'status' }, t(state.busy ? 'working' : state.loading ? 'loading' : state.notice)),
    packs.length > 0 && h('div', { className: 'eduwork-extensions-recommendations' },
      h('h3', null, t('recommendationTitle')), h('p', null, t('recommendationIntro')),
      ...packs.map(item => h('article', { key: item.pack.id, className: 'eduwork-extensions-pack' },
        h('div', { className: 'eduwork-extensions-pack-heading' }, h('h4', null, resolveText(item.pack.title)), h('span', null, `${t('packCount')} ${item.enabled}/${item.rows.length}`)),
        h('p', null, resolveText(item.pack.description)),
        h(Button, { disabled: state.busy || state.loading || !item.canEnable, onClick: () => void controller.enablePack(item.pack.extensions) }, t(item.canEnable ? 'enablePack' : 'packEnabled'))))),
    !state.loading && !state.rows.length && !state.error && h('p', null, t('empty')),
    ...groups.flatMap(group => [
      h('h2', { key: 'group-' + group.group, className: 'eduwork-extensions-group' }, t(groupKey[group.group])),
      ...group.rows.map(row => h('article', { key: row.name },
        h('div', { className: 'eduwork-extensions-heading' }, h('h3', null, resolveText(row.title)), h('span', null, t(row.enabled ? 'enabled' : 'disabled')),
          h(Switch, { checked: row.enabled, label: resolveText(row.title), disabled: state.busy || state.loading || Boolean(row.readOnlyReason) || (!row.enabled && Boolean(row.error)), onChange: value => row.builtin ? controller.setEnabledBuiltin(row.id, value) : controller.setEnabled(row.name, value) })),
        h('p', null, resolveText(row.description)),
        !row.enabled && !row.readOnlyReason && h('p', { className: 'eduwork-extensions-requirement' }, t('disabledKeepsData')),
        row.requirement && h('p', { className: 'eduwork-extensions-requirement' }, resolveText(row.requirement)),
        row.entry && h('p', { className: 'eduwork-extensions-entry' }, resolveText(row.entry)),
        h('div', { className: 'eduwork-extensions-actions' }, h('code', null, `${row.builtin ? row.id : row.name}${row.version ? ' · ' + row.version : ''}`),
          !row.builtin && h('a', { href: row.documentation, target: '_blank', rel: 'noreferrer' }, t('docs')),
          !row.builtin && row.enabled && configRegistry.has(row.name) && h(Button, { disabled: state.busy || Boolean(state.notice), 'aria-expanded': open === row.name, onClick: () => setOpen(open === row.name ? null : row.name) }, t(open === row.name ? 'close' : 'configure'))),
        row.error && h('p', { role: 'alert' }, t('unavailable')),
        row.readOnlyReason && h('p', null, t('protected')),
        !row.builtin && row.enabled && open === row.name && (configRegistry.has(row.name) ? renderSlot(CONFIG_SLOT, {}, { entryKey: row.name }) : h('p', { role: 'status' }, t('waiting'))))),
    ]),
    h('section', { className: 'eduwork-extensions-privacy' }, h('h3', null, t('privacyTitle')),
      h('p', null, t('privacyMemory')), h('p', null, t('privacySide')), h('p', null, t('privacyNote'))),
    h('section', { className: 'eduwork-extensions-feedback' }, h('h3', null, t('feedbackTitle')), h('p', null, t('feedbackHelp')),
      h('div', { className: 'eduwork-extensions-feedback-actions' },
        h('a', { href: 'mailto:itservice@cppu.edu.cn?subject=JDwork%20%E6%89%A9%E5%B1%95%E5%8F%8D%E9%A6%88' }, t('feedbackMail')),
        h(Button, { onClick: () => void copyDiagnostics() }, t('copyDiagnostics'))),
      copied && h('p', { role: 'status' }, t(copied))),
  )
}
export function apply(ctx) {
  ctx.effect(() => ctx.locale.register(NS, copy))
  const controller = new ExtensionsController(ctx.remote.pluginManager, ctx.logger)
  ctx.effect(() => () => controller.dispose())
  ctx.effect(() => {
    const refresh = () => { if (controller.getSnapshot().rows.length || controller.getSnapshot().loading) void controller.refresh() }
    const off = [ctx.remote.$on('plugin-manager/changed', refresh), ctx.on('connection/reset', refresh)]
    return () => off.forEach(fn => fn())
  })
  const configRegistry = {
    subscribe: fn => ctx.slots.subscribe(CONFIG_SLOT, fn),
    getSnapshot: () => ctx.slots.getVersion(CONFIG_SLOT),
    has: name => ctx.slots.entries(CONFIG_SLOT).some(entry => entry.options.key === name),
  }
  ctx.slots.inject('plugins.tab', () => ctx.slots.register({
    name: 'plugins.tab', id: NS, label: () => ctx.locale.bind(NS)('title'), locale: NS,
    children: { [CONFIG_SLOT]: { kind: 'keyed', scope: 'root' } },
    inject: () => ({ controller, configRegistry, resolveText: text => typeof text === 'string' ? text : ctx.locale.resolveText(text) }),
  }, Extensions))
  ctx.effect(() => {
    const style = document.createElement('style')
    style.textContent = '.eduwork-extensions{color:var(--dsw-alias-label-primary);font-size:14px}.eduwork-extensions p{line-height:1.6}.eduwork-extensions article{border:1px solid var(--dsw-alias-border-l4);border-radius:12px;padding:20px;margin:16px 0}.eduwork-extensions h3{font-size:15px;margin:0;flex:1}.eduwork-extensions-intro,.eduwork-extensions-heading,.eduwork-extensions-actions,.eduwork-extensions-pack-heading,.eduwork-extensions-feedback-actions{display:flex;gap:12px;align-items:center;flex-wrap:wrap}.eduwork-extensions-intro p{flex:1;min-width:200px}.eduwork-extensions-actions code{font-size:12px;overflow-wrap:anywhere;flex:1;min-width:180px}.eduwork-extensions a{color:var(--dsw-alias-brand-primary)}.eduwork-extensions-recommendations{padding:16px 0}.eduwork-extensions-pack-heading h4{flex:1;margin:0;font-size:14px}.eduwork-extensions-requirement{color:var(--dsw-alias-label-secondary);font-size:12px}.eduwork-extensions-entry{color:var(--dsw-alias-label-secondary);font-size:13px}.eduwork-extensions-group{font-size:16px;margin:24px 0 8px}.eduwork-extensions-privacy,.eduwork-extensions-feedback{border-top:1px solid var(--dsw-alias-border-l4);padding-top:14px;margin-top:20px}'
    document.head.append(style); return () => style.remove()
  })
}
