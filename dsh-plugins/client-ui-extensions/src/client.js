import React, { useEffect, useState, useSyncExternalStore } from 'react'
import { Button, Switch } from '@deepseek-ai/dsh-client-ui-primitives'
import { ExtensionsController } from './controller.js'
import { NS, copy } from '../lib/strings.js'
export const CONFIG_SLOT = 'eduwork.extensions.config'
const h = React.createElement
export const inject = ['slots', 'locale', 'remote', 'remote.pluginManager']

function pluginDiagnostics(state) {
  const lines = state.rows.map(row => `${row.name} ${row.version ?? ''} ${row.enabled ? 'enabled' : 'disabled'}${row.error ? ' error' : ''}`.trim())
  return ['JDwork plugin diagnostics (no conversation or credentials)', ...lines, ...(state.error ? [`page error: ${state.error}`] : [])].join('\n')
}

function Row({ row, state, controller, t, resolveText, configRegistry, renderSlot, open, setOpen, confirm, setConfirm }) {
  const thirdParty = row.group === 'thirdParty'
  const hasConfig = !row.builtin && Boolean(configRegistry) && configRegistry.has(row.name)
  const toggle = value => {
    if (thirdParty && value) { setConfirm(row.name); return }
    if (row.builtin) void controller.setEnabledBuiltin(row.id, value)
    else void controller.setEnabled(row.name, value)
  }
  return h('article', { key: row.name },
    h('div', { className: 'eduwork-extensions-heading' },
      h('h3', null, resolveText(row.title), thirdParty && h('span', { className: 'eduwork-extensions-badge' }, t('thirdPartyBadge'))),
      h('span', null, t(row.enabled ? 'enabled' : 'disabled')),
      h(Switch, { checked: row.enabled, label: resolveText(row.title), disabled: state.busy || state.loading || Boolean(row.readOnlyReason) || (!row.enabled && Boolean(row.error)), onChange: toggle })),
    h('p', null, resolveText(row.description)),
    !row.enabled && !row.readOnlyReason && h('p', { className: 'eduwork-extensions-requirement' }, t('disabledKeepsData')),
    row.requirement && h('p', { className: 'eduwork-extensions-requirement' }, resolveText(row.requirement)),
    row.entry && h('p', { className: 'eduwork-extensions-entry' }, resolveText(row.entry)),
    thirdParty && confirm === row.name && h('div', { className: 'eduwork-extensions-confirm', role: 'alertdialog' },
      h('p', null, t('thirdPartyConfirm')),
      h('div', { className: 'eduwork-extensions-confirm-actions' },
        h(Button, { onClick: () => setConfirm(null) }, t('cancel')),
        h(Button, { onClick: () => { setConfirm(null); void controller.setEnabled(row.name, true) } }, t('confirmEnable')))),
    h('div', { className: 'eduwork-extensions-actions' },
      h('code', null, `${row.builtin ? row.id : row.name}${row.version ? ' · ' + row.version : ''}`),
      !row.builtin && row.documentation && h('a', { href: row.documentation, target: '_blank', rel: 'noreferrer' }, t('docs')),
      hasConfig && row.enabled && h(Button, { disabled: state.busy || Boolean(state.notice), 'aria-expanded': open === row.name, onClick: () => setOpen(open === row.name ? null : row.name) }, t(open === row.name ? 'close' : 'configure'))),
    row.error && h('p', { role: 'alert' }, t('unavailable')),
    row.readOnlyReason && h('p', null, t('protected')),
    hasConfig && row.enabled && open === row.name && (renderSlot ? renderSlot(CONFIG_SLOT, {}, { entryKey: row.name }) : h('p', { role: 'status' }, t('waiting'))),
  )
}

function Extensions({ mode, controller, configRegistry, resolveText, t, renderSlot }) {
  const state = useSyncExternalStore(controller.subscribe, controller.getSnapshot)
  const [open, setOpen] = useState(null)
  const [copied, setCopied] = useState(null)
  const [confirm, setConfirm] = useState(null)
  useSyncExternalStore(configRegistry.subscribe, configRegistry.getSnapshot)
  useEffect(() => { void controller.refresh() }, [controller])
  const isJdwork = mode === 'jdwork'
  const publicRows = state.rows.filter(row => row.group === 'tools')
  const thirdPartyRows = state.rows.filter(row => row.group === 'thirdParty')
  const builtinRows = state.builtinRows.map(row => ({ ...row, builtin: true }))
  const copyDiagnostics = async () => {
    try { await navigator.clipboard.writeText(pluginDiagnostics(state)); setCopied('copied') }
    catch { setCopied('copyFailed') }
  }
  const row = item => h(Row, { key: item.builtin ? `builtin-${item.id}` : item.name, row: item, state, controller, t, resolveText, configRegistry, renderSlot, open, setOpen, confirm, setConfirm })
  return h('section', { className: 'eduwork-extensions', 'aria-label': t(isJdwork ? 'title' : 'publicTitle'), 'aria-busy': state.busy || state.loading },
    h('div', { className: 'eduwork-extensions-intro' }, h('p', null, t(isJdwork ? 'jdworkIntro' : 'intro')), h(Button, { disabled: state.busy || state.loading, onClick: () => controller.refresh() }, t('refresh'))),
    state.error && h('p', { role: 'alert' }, t(state.error)),
    (state.notice || state.busy || state.loading) && h('p', { role: 'status' }, t(state.busy ? 'working' : state.loading ? 'loading' : state.notice)),
    isJdwork
      ? [
          h('h2', { key: 'group-school', className: 'eduwork-extensions-group' }, t('groupSchool')),
          ...builtinRows.map(row),
          thirdPartyRows.length > 0 && h('h2', { key: 'group-third-party', className: 'eduwork-extensions-group' }, t('groupThirdParty')),
          ...thirdPartyRows.map(row),
        ]
      : [
          publicRows.length > 0 && h('h2', { key: 'group-public', className: 'eduwork-extensions-group' }, t('groupPublic')),
          ...publicRows.map(row),
          !state.loading && !publicRows.length && !state.error && h('p', { key: 'empty' }, t('empty')),
          h('section', { key: 'privacy', className: 'eduwork-extensions-privacy' }, h('h3', null, t('privacyTitle')),
            h('p', null, t('privacyMemory')), h('p', null, t('privacySide')), h('p', null, t('privacyNote'))),
          h('section', { key: 'feedback', className: 'eduwork-extensions-feedback' }, h('h3', null, t('feedbackTitle')), h('p', null, t('feedbackHelp')),
            h('div', { className: 'eduwork-extensions-feedback-actions' },
              h('a', { href: 'mailto:itservice@cppu.edu.cn?subject=JDwork%20%E6%89%A9%E5%B1%95%E5%8F%8D%E9%A6%88' }, t('feedbackMail')),
              h(Button, { onClick: () => void copyDiagnostics() }, t('copyDiagnostics'))),
            copied && h('p', { role: 'status' }, t(copied))),
        ],
  )
}

export function apply(ctx) {
  ctx.effect(() => ctx.locale.register(NS, copy))
  const controller = new ExtensionsController(ctx.remote.pluginManager)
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
  const emptyConfigRegistry = { subscribe: () => () => {}, getSnapshot: () => 0, has: () => false }
  const resolveText = text => typeof text === 'string' ? text : ctx.locale.resolveText(text)
  ctx.slots.inject('plugins.tab', () => ctx.slots.register({
    name: 'plugins.tab', id: NS, label: () => ctx.locale.bind(NS)('title'), locale: NS,
    inject: () => ({ mode: 'jdwork', controller, configRegistry: emptyConfigRegistry, resolveText }),
  }, Extensions))
  ctx.slots.inject('plugins.tab', () => ctx.slots.register({
    name: 'plugins.tab', id: `${NS}-public`, label: () => ctx.locale.bind(NS)('publicTitle'), locale: NS,
    children: { [CONFIG_SLOT]: { kind: 'keyed', scope: 'root' } },
    inject: () => ({ mode: 'public', controller, configRegistry, resolveText }),
  }, Extensions))
  ctx.effect(() => {
    const style = document.createElement('style')
    style.textContent = '.eduwork-extensions{color:var(--dsw-alias-label-primary);font-size:14px}.eduwork-extensions p{line-height:1.6}.eduwork-extensions article{border:1px solid var(--dsw-alias-border-l4);border-radius:12px;padding:20px;margin:16px 0}.eduwork-extensions h3{font-size:15px;margin:0;flex:1;display:flex;align-items:center;gap:8px}.eduwork-extensions-intro,.eduwork-extensions-heading,.eduwork-extensions-actions,.eduwork-extensions-feedback-actions{display:flex;gap:12px;align-items:center;flex-wrap:wrap}.eduwork-extensions-intro p{flex:1;min-width:200px}.eduwork-extensions-actions code{font-size:12px;overflow-wrap:anywhere;flex:1;min-width:180px}.eduwork-extensions a{color:var(--dsw-alias-brand-primary)}.eduwork-extensions-requirement{color:var(--dsw-alias-label-secondary);font-size:12px}.eduwork-extensions-entry{color:var(--dsw-alias-label-secondary);font-size:13px}.eduwork-extensions-group{font-size:16px;margin:24px 0 8px}.eduwork-extensions-privacy,.eduwork-extensions-feedback{border-top:1px solid var(--dsw-alias-border-l4);padding-top:14px;margin-top:20px}.eduwork-extensions-badge{font-size:11px;line-height:1.6;padding:0 7px;border-radius:999px;border:1px solid var(--dsw-alias-border-l4);color:var(--dsw-alias-label-secondary);font-weight:400}.eduwork-extensions-confirm{border:1px solid var(--dsw-alias-border-l4);border-radius:10px;padding:12px 14px;margin:10px 0;background:var(--dsw-alias-bg-l2,#f7f8fa)}.eduwork-extensions-confirm p{margin:0 0 10px}.eduwork-extensions-confirm-actions{display:flex;gap:8px;justify-content:flex-end}'
    document.head.append(style); return () => style.remove()
  })
}
