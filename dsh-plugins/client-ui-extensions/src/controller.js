import { extensions, builtins } from '../lib/catalog.js'

// UI projection, not another plugin manager. The native Host owns persistence,
// compatibility checks, authorization, HMR and restart decisions.
export class ExtensionsController {
constructor(manager, catalog = extensions) {
    this.manager = manager; this.catalog = catalog
    this.listeners = new Set(); this.sequence = 0; this.disposed = false
    this.state = { rows: [], builtinRows: [], loading: false, busy: false, error: '', notice: '' }
  }
  getSnapshot = () => this.state
  subscribe = fn => { this.listeners.add(fn); return () => this.listeners.delete(fn) }
  patch(update) {
    if (this.disposed) return
    this.state = { ...this.state, ...update }
    for (const fn of this.listeners) fn()
  }
  async refresh() {
    const sequence = ++this.sequence
    this.patch({ loading: true })
    try {
      // RC5 Remote checks positional arity even for optional parameters.
      const result = await this.manager.listBundles({})
      if (!result.ok) throw Error('list failed')
      if (sequence !== this.sequence || this.disposed) return
      const rows = this.catalog.flatMap(entry => {
        const bundle = result.value.find(row => row.name === entry.name)
        // Do not offer an unpublished, absent or edition-excluded package.
        return bundle && bundle.availability !== 'missing' ? [{ ...bundle, ...entry }] : []
      })
      const plugins = await this.manager.listPlugins()
      if (!plugins.ok) throw Error('list plugins failed')
      const builtinRows = builtins.map(meta => {
        // The native inventory keys entries as "include:<row id>" (or exposes
        // the plain patch id); accept all three shapes so the switch state
        // matches the real manager output.
        const row = plugins.value.find(plugin =>
          plugin.entryId === meta.id || plugin.patchId === meta.id || (typeof plugin.entryId === 'string' && plugin.entryId.endsWith(':' + meta.id)))
        if (!row) return { ...meta, enabled: false, readOnlyReason: 'missing' }
        // OIDC must never be switchable: sign-in depends on it. Lock it here
        // even when the manager would accept the toggle.
        if (meta.id === 'enterprise-oidc') return { ...row, ...meta, readOnlyReason: row.readOnlyReason ?? 'management-required' }
        return { ...row, ...meta }
      })
      this.patch({ rows, builtinRows, loading: false, error: '' })
    } catch {
      if (sequence === this.sequence) this.patch({ loading: false, error: 'loadFailed' })
    }
  }
  async setEnabled(name, enabled) {
    const row = this.state.rows.find(row => row.name === name)
    if (this.disposed || this.state.busy || !row || row.readOnlyReason || (enabled && row.error)) return
    this.patch({ busy: true, error: '', notice: '' })
    let error = '', notice = ''
    try {
      const result = await this.manager.setBundleEnabled(name, enabled)
      if (!result.ok || result.value.application === 'failed' || result.value.application === 'cancelled') error = 'changeFailed'
      else if (result.value.application === 'restart-required') notice = 'restartRequired'
      else if (result.value.application !== 'applied') notice = 'notApplied'
    } catch { error = 'changeFailed' }
    // Never infer success from the switch click or erase a persisted choice
    // after a transport reset. Read the native selection back in either case.
    await this.refresh()
    this.patch({ busy: false, notice, error: error || this.state.error })
  }
  async setEnabledBuiltin(id, enabled) {
    const row = this.state.builtinRows.find(item => item.id === id)
    if (this.disposed || this.state.busy || !row || row.readOnlyReason || !row.patchId || id === 'enterprise-oidc') return
    this.patch({ busy: true, error: '', notice: '' })
    let error = '', notice = ''
    try {
      // The manager matches listPlugins entries by their full entry id
      // (e.g. include:cppu-data-query), not the bare plugin id.
      const result = await this.manager.setPluginEnabled(row.entryId ?? id, enabled)
      if (!result.ok || result.value.application === 'failed' || result.value.application === 'cancelled') error = 'changeFailed'
      else if (result.value.application === 'restart-required') notice = 'restartRequired'
      else if (result.value.application !== 'applied') notice = 'notApplied'
    } catch { error = 'changeFailed' }
    await this.refresh()
    this.patch({ busy: false, notice, error: error || this.state.error })
  }
  /** Opt-in starter pack: enable only the missing, actionable rows. */
  async enablePack(names) {
    if (this.disposed) return
    for (const name of names) {
      const row = this.state.rows.find(item => item.name === name)
      if (!row || row.enabled || row.error || row.readOnlyReason) continue
      await this.setEnabled(name, true)
    }
  }
  dispose() { this.disposed = true; ++this.sequence; this.listeners.clear() }
}
