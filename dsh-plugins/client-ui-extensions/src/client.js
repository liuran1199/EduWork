import React, { useEffect, useState, useSyncExternalStore } from 'react'
import { Button, Switch } from '@deepseek-ai/dsh-client-ui-primitives'
import { ExtensionsController } from './controller.js'
import { extensionPacks } from '../lib/catalog.js'
const h = React.createElement
export const inject = ['slots', 'locale', 'remote', 'remote.pluginManager']
const NS = 'eduwork-extensions'
export const CONFIG_SLOT = 'eduwork.extensions.config'
const copy = {
  zh: { title: 'EduWork 扩展', intro: '按需启用随应用提供的扩展。停用会保留配置和数据；账号及服务配置仍可在设置中管理。', empty: '当前版本没有可用的可选扩展。', loading: '正在读取插件状态…', working: '正在应用更改…', refresh: '刷新', enabled: '已启用', disabled: '未启用', configure: '配置', close: '收起配置', docs: '使用说明', loadFailed: '暂时无法读取插件状态，请刷新重试。', changeFailed: '未能确认更改已生效，请刷新检查当前状态。', restartRequired: '配置已保存，请重启应用使更改生效。', notApplied: '配置已保存，当前运行状态尚未确认，请刷新检查。', unavailable: '插件存在兼容或加载问题，请在插件管理页查看详情。', waiting: '配置界面尚未就绪；如已提示需要重启，请先重启应用。', protected: '此插件由当前部署管理，无法在这里切换。', recommendationTitle: '按任务启用', recommendationIntro: '不知道从哪开始？选一个任务套餐，只启用你还没有的扩展；不会改动已经启用的项，随时可在这里关闭。', packEnabled: '已全部启用', enablePack: '一键启用', packCount: '已启用', privacyTitle: '数据与隐私', privacyMemory: '本地记忆保存在本机；被引用的记忆会随对话发送给你当前选择的模型。可在设置中查看、修改或关闭本地记忆。', privacySide: '批注内容会随下一条消息发送给当前模型；侧聊是独立的会话分支，内容同样会发送给当前模型。可以在本页关闭批注或侧聊，停用会保留配置和数据。', privacyNote: '任务中读取的文件内容会发送给所选模型。请不要处理未经授权的敏感数据。', feedbackTitle: '反馈与诊断', feedbackHelp: '遇到问题可发邮件反馈；请写明系统与客户端版本、操作步骤和看到的错误。需要时复制插件诊断信息一并发送。', feedbackMail: '发送反馈邮件', copyDiagnostics: '复制插件诊断', copied: '插件诊断信息已复制（不含对话或凭据）。', copyFailed: '复制失败，请手动记录扩展名称、版本与启用状态。' },
  en: { title: 'EduWork extensions', intro: 'Enable bundled extensions as needed. Disabling preserves configuration and data. Manage account and service options in Settings.', empty: 'This version has no available optional extensions.', loading: 'Reading plugin status…', working: 'Applying changes…', refresh: 'Refresh', enabled: 'Enabled', disabled: 'Disabled', configure: 'Configure', close: 'Close settings', docs: 'Guide', loadFailed: 'Could not read plugin status. Refresh to retry.', changeFailed: 'The change could not be confirmed. Refresh to check the current state.', restartRequired: 'Configuration saved. Restart the app to apply it.', notApplied: 'Configuration saved, but the running state is not confirmed. Refresh to check.', unavailable: 'The plugin has a compatibility or loading problem. See the plugin manager for details.', waiting: 'The settings interface is not ready. Restart the app if requested.', protected: 'This deployment manages the plugin; it cannot be switched here.', recommendationTitle: 'Start by task', recommendationIntro: 'Pick a starter pack to enable only the extensions you do not already have. Existing choices are left untouched and can be turned off here at any time.', packEnabled: 'All enabled', enablePack: 'Enable pack', packCount: 'Enabled', privacyTitle: 'Data and privacy', privacyMemory: 'Local memory is stored on this computer; memories used as context are sent to the model you selected. You can view, edit or disable local memory in Settings.', privacySide: 'Annotation text is sent with your next message to the current model. Side chat is a separate session branch and its content is also sent to the current model. Turn annotations or side chat off on this page; disabling preserves configuration and data.', privacyNote: 'File contents read for a task may be sent to the selected model. Do not process sensitive data you are not authorized to use.', feedbackTitle: 'Feedback and diagnostics', feedbackHelp: 'For problems, write to support with your OS and client versions, steps and the error you saw. Copy the plugin diagnostics below and include them if useful.', feedbackMail: 'Send feedback email', copyDiagnostics: 'Copy plugin diagnostics', copied: 'Plugin diagnostics copied (no conversation or credentials included).', copyFailed: 'Copy failed. Please note the extension names, versions and enabled state manually.' },
}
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
    ...state.rows.map(row => h('article', { key: row.name },
      h('div', { className: 'eduwork-extensions-heading' }, h('h3', null, resolveText(row.title)), h('span', null, t(row.enabled ? 'enabled' : 'disabled')),
        h(Switch, { checked: row.enabled, label: resolveText(row.title), disabled: state.busy || state.loading || Boolean(row.readOnlyReason) || (!row.enabled && Boolean(row.error)), onChange: value => controller.setEnabled(row.name, value) })),
      h('p', null, resolveText(row.description)),
      row.requirement && h('p', { className: 'eduwork-extensions-requirement' }, resolveText(row.requirement)),
      h('div', { className: 'eduwork-extensions-actions' }, h('code', null, `${row.name}${row.version ? ' · ' + row.version : ''}`),
        h('a', { href: row.documentation, target: '_blank', rel: 'noreferrer' }, t('docs')),
        row.enabled && configRegistry.has(row.name) && h(Button, { disabled: state.busy || Boolean(state.notice), 'aria-expanded': open === row.name, onClick: () => setOpen(open === row.name ? null : row.name) }, t(open === row.name ? 'close' : 'configure'))),
      row.error && h('p', { role: 'alert' }, t('unavailable')),
      row.readOnlyReason && h('p', null, t('protected')),
      row.enabled && open === row.name && (configRegistry.has(row.name) ? renderSlot(CONFIG_SLOT, {}, { entryKey: row.name }) : h('p', { role: 'status' }, t('waiting'))))),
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
  ctx.slots.inject('plugins.tab', () => ctx.slots.register({
    name: 'plugins.tab', id: NS, label: () => ctx.locale.bind(NS)('title'), locale: NS,
    children: { [CONFIG_SLOT]: { kind: 'keyed', scope: 'root' } },
    inject: () => ({ controller, configRegistry, resolveText: text => typeof text === 'string' ? text : ctx.locale.resolveText(text) }),
  }, Extensions))
  ctx.effect(() => {
    const style = document.createElement('style')
    style.textContent = '.eduwork-extensions{color:var(--dsw-alias-label-primary);font-size:14px}.eduwork-extensions p{line-height:1.6}.eduwork-extensions article{border:1px solid var(--dsw-alias-border-l4);border-radius:12px;padding:20px;margin:16px 0}.eduwork-extensions h3{font-size:15px;margin:0;flex:1}.eduwork-extensions-intro,.eduwork-extensions-heading,.eduwork-extensions-actions,.eduwork-extensions-pack-heading,.eduwork-extensions-feedback-actions{display:flex;gap:12px;align-items:center;flex-wrap:wrap}.eduwork-extensions-intro p{flex:1;min-width:200px}.eduwork-extensions-actions code{font-size:12px;overflow-wrap:anywhere;flex:1;min-width:180px}.eduwork-extensions a{color:var(--dsw-alias-brand-primary)}.eduwork-extensions-recommendations{padding:16px 0}.eduwork-extensions-pack-heading h4{flex:1;margin:0;font-size:14px}.eduwork-extensions-requirement{color:var(--dsw-alias-label-secondary);font-size:12px}.eduwork-extensions-privacy,.eduwork-extensions-feedback{border-top:1px solid var(--dsw-alias-border-l4);padding-top:14px;margin-top:20px}'
    document.head.append(style); return () => style.remove()
  })
}
