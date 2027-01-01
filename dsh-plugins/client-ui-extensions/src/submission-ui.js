import React, { useEffect, useState } from 'react'
import { Button } from '@deepseek-ai/dsh-client-ui-primitives'
import { copy } from '../lib/strings.js'

const h = React.createElement
const UPLOAD_CHUNK = 128 * 1024
const LIMITS = { source: 10 * 1024 * 1024, icon: 32 * 1024, screenshot: 2 * 1024 * 1024, screenshots: 3 }
const SEMVER = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/
const PACKAGE = /^(?:@[a-z0-9][a-z0-9._-]*\/)?[a-z0-9][a-z0-9._-]*$/

export async function submissionRequest(action, payload = {}, timeoutMs = 30000) {
  try {
    const response = await fetch('/api/cppuPluginSubmissions/request', {
      method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' },
      signal: AbortSignal.timeout(timeoutMs),
      body: JSON.stringify({
        type: 'client-request', rpcId: crypto.randomUUID(), method: 'cppuPluginSubmissions/request',
        payload: { args: { request: JSON.stringify({ ...payload, action }) } },
      }),
    })
    if (!response.ok) return { ok: false, code: 'HOST_ERROR', message: '' }
    const envelope = await response.json()
    const result = envelope?.result
    if (!result?.ok) return { ok: false, code: 'HOST_ERROR', message: typeof result?.error?.message === 'string' ? result.error.message : '' }
    let value = result.value
    if (typeof value === 'string') value = JSON.parse(value)
    return value && typeof value === 'object' ? value : { ok: false, code: 'BAD_RESPONSE', message: '' }
  } catch (error) {
    return { ok: false, code: error?.name === 'TimeoutError' ? 'TIMEOUT' : 'LOCAL_ERROR', message: '' }
  }
}

const STATUS_KEYS = {
  submitted: 'statusSubmitted', 'precheck-passed': 'statusPrecheckPassed', 'needs-changes': 'statusNeedsChanges',
  'content-review': 'statusContentReview', 'tech-review': 'statusTechReview', approved: 'statusApproved',
  published: 'statusPublished', rejected: 'statusRejected', withdrawn: 'statusWithdrawn', 'security-hold': 'statusSecurityHold',
  unpublished: 'statusUnpublished',
}
const STATUS_TONES = {
  submitted: 'info', 'precheck-passed': 'info', 'needs-changes': 'warn', 'content-review': 'info', 'tech-review': 'info',
  approved: 'ok', published: 'ok', rejected: 'bad', withdrawn: 'neutral', 'security-hold': 'warn',
  unpublished: 'neutral',
}
const STAGE_KEYS = { precheck: 'stagePrecheck', content: 'stageContent', 'content-review': 'stageContent', tech: 'stageTech', 'tech-review': 'stageTech', publish: 'stagePublish', published: 'stagePublish', comment: 'stageComment', system: 'stageSystem' }
const ROLE_KEYS = { 'content-reviewer': 'roleContent', 'tech-reviewer': 'roleTech', publisher: 'rolePublisher', submitter: 'roleSubmitter', system: 'roleSystem' }
// The school API uses lowercase wire codes; the Host uses uppercase local codes.
const CODE_ALIASES = {
  unauthenticated: 'NOT_CONNECTED', forbidden: 'FORBIDDEN', not_found: 'NOT_FOUND', body_too_large: 'FILE_TOO_LARGE',
  validation_failed: 'INVALID_FIELDS', invalid_state: 'INVALID_STATE', duplicate_version: 'DUPLICATE_VERSION',
}
const ERROR_KEYS = new Set([
  'NOT_CONNECTED', 'NOT_READY', 'TIMEOUT', 'NETWORK_ERROR', 'FORBIDDEN', 'NOT_FOUND', 'FILE_TOO_LARGE', 'INVALID_FIELDS',
  'UPLOAD_EXPIRED', 'INVALID_UPLOAD', 'UPLOAD_INCOMPLETE', 'INVALID_FILE', 'TOO_MANY_FILES', 'BUSY', 'SERVER_ERROR',
  'BAD_RESPONSE', 'HOST_ERROR', 'RATE_LIMITED', 'NOT_CONFIGURED', 'BAD_REQUEST', 'LOCAL_ERROR', 'INVALID_STATE', 'DUPLICATE_VERSION',
])

function errorText(t, result) {
  const rawCode = result?.code
  const code = typeof rawCode === 'string' ? (CODE_ALIASES[rawCode] ?? rawCode) : ''
  const hasMessage = typeof result?.message === 'string' && result.message.trim()
  // Server-side validation explains the exact field or precheck problem.
  if (code === 'INVALID_FIELDS' && hasMessage) return result.message.trim()
  if (ERROR_KEYS.has(code)) {
    const key = 'error_' + code
    if (copy.zh[key] || copy.en[key]) return t(key)
  }
  if (hasMessage) return result.message.trim()
  return t('genericError')
}
function statusKey(status) { return STATUS_KEYS[status] ?? null }
function statusLabel(t, status, label) {
  const key = statusKey(status)
  return key ? t(key) : (typeof label === 'string' && label.trim() ? label : (typeof status === 'string' && status ? status : ''))
}
function formatTime(value) {
  if (value === undefined || value === null || value === '') return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return typeof value === 'string' ? value : ''
  const pad = n => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`
}
function sizeText(bytes) {
  if (typeof bytes !== 'number' || !Number.isFinite(bytes) || bytes < 0) return ''
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KiB`
  return `${(bytes / 1024 / 1024).toFixed(1)} MiB`
}
function recordOf(result) { return result?.submission ?? result?.record ?? result }
function feedbackOf(record) { return Array.isArray(record?.feedback) ? record.feedback : [] }
function latestFeedback(record) {
  const list = feedbackOf(record)
  return list.length ? list[list.length - 1] : null
}

function blankFields(source = {}) {
  const text = value => typeof value === 'string' ? value : ''
  const permissions = source.permissions ?? {}
  const selfTest = source.selfTest ?? {}
  return {
    name: text(source.name), version: text(source.version), titleZh: text(source.titleZh), titleEn: text(source.titleEn),
    descriptionZh: text(source.descriptionZh), descriptionEn: text(source.descriptionEn), author: text(source.author),
    license: text(source.license), homepage: text(source.homepage), repositoryUrl: text(source.repositoryUrl),
    changelog: text(source.changelog), enginesDsh: text(source.enginesDsh) || '>=0.3.0-rc.5', usage: text(source.usage),
    permissions: {
      network: permissions.network === true, networkTargets: text(permissions.networkTargets),
      files: permissions.files === true, fileScope: text(permissions.fileScope),
      commands: permissions.commands === true, credentials: permissions.credentials === true,
      dataUpload: permissions.dataUpload === true, dataDestination: text(permissions.dataDestination),
      background: permissions.background === true, notifications: permissions.notifications === true,
    },
    selfTest: {
      testedVersion: text(selfTest.testedVersion),
      platforms: Array.isArray(selfTest.platforms) ? selfTest.platforms.filter(value => typeof value === 'string') : [],
      knownIssues: text(selfTest.knownIssues),
      uosSupport: ['tested', 'unsupported', 'untested'].includes(selfTest.uosSupport) ? selfTest.uosSupport : 'untested',
    },
  }
}

function base64Of(bytes) {
  let binary = ''
  for (let index = 0; index < bytes.length; index += 0x8000) {
    binary += String.fromCharCode.apply(null, bytes.subarray(index, index + 0x8000))
  }
  return btoa(binary)
}

function checkFile(kind, file, t) {
  if (!file || typeof file.size !== 'number') return t('error_INVALID_FILE')
  if (file.size <= 0) return t('error_INVALID_FILE')
  if (kind === 'source') {
    if (!/\.zip$/i.test(file.name)) return t('errSourceType')
    if (file.size > LIMITS.source) return t('error_FILE_TOO_LARGE')
  } else if (kind === 'icon') {
    if (!/\.(?:svg|png|jpe?g|webp)$/i.test(file.name)) return t('errIconType')
    if (file.size > LIMITS.icon) return t('error_FILE_TOO_LARGE')
  } else {
    if (!/\.(?:png|jpe?g|webp)$/i.test(file.name)) return t('errScreenshotType')
    if (file.size > LIMITS.screenshot) return t('error_FILE_TOO_LARGE')
  }
  return null
}

function StatusChip({ t, status, label }) {
  const key = statusKey(status)
  const text = statusLabel(t, status, label)
  if (!text) return null
  return h('span', { className: 'eduwork-extensions-chip eduwork-extensions-chip-' + (STATUS_TONES[status] ?? 'neutral') }, text)
}

function FeedbackList({ t, record }) {
  const feedback = feedbackOf(record)
  if (!feedback.length) return h('p', { className: 'eduwork-extensions-requirement' }, t('feedbackEmpty'))
  return h('div', null, feedback.map((entry, index) => {
    const stage = STAGE_KEYS[entry?.stage] ? t(STAGE_KEYS[entry.stage]) : (typeof entry?.stage === 'string' && entry.stage ? entry.stage : t('feedbackTitle2'))
    const roleKey = ROLE_KEYS[entry?.reviewerRole]
    const role = roleKey ? t(roleKey) : (typeof entry?.reviewerRole === 'string' && entry.reviewerRole ? entry.reviewerRole : '')
    const meta = [stage, formatTime(entry?.at), role ? `${t('feedbackReviewer')}：${role}` : ''].filter(Boolean).join(' · ')
    const items = Array.isArray(entry?.items) ? entry.items.filter(value => typeof value === 'string' && value.trim()) : []
    const message = typeof entry?.message === 'string' ? entry.message.trim() : ''
    return h('div', { key: index, className: 'eduwork-extensions-feedback-item' },
      h('h4', null, meta),
      message && h('p', null, message),
      items.length > 0 && h('ul', null, items.map((item, itemIndex) => h('li', { key: itemIndex }, item))))
  }))
}

function StepBar({ t, record }) {
  const status = record?.status
  const busy = !statusKey(status)
  if (busy && !['needs-changes', 'rejected', 'withdrawn', 'security-hold'].includes(status)) return null
  const labels = ['stepSubmitted', 'stepPrecheck', 'stepContent', 'stepTech', 'stepPublished']
  let states
  if (status === 'published' || status === 'unpublished') states = ['done', 'done', 'done', 'done', 'done']
  else if (status === 'approved') states = ['done', 'done', 'done', 'done', 'current']
  else if (status === 'tech-review') states = ['done', 'done', 'done', 'current', 'pending']
  else if (status === 'content-review') states = ['done', 'done', 'current', 'pending', 'pending']
  else if (status === 'precheck-passed') states = ['done', 'done', 'current', 'pending', 'pending']
  else if (status === 'submitted') states = ['done', 'current', 'pending', 'pending', 'pending']
  else if (status === 'withdrawn') states = ['done', 'pending', 'pending', 'pending', 'pending']
  else {
    // needs-changes / rejected / security-hold: mark the stage of the latest feedback.
    const stage = latestFeedback(record)?.stage
    states = ['done', 'done', 'done', 'done', 'pending']
    if (status === 'security-hold') states = ['done', 'done', 'done', 'done', 'pending']
    else if (!stage || stage === 'precheck') states = ['done', 'failed', 'pending', 'pending', 'pending']
    else if (stage === 'content' || stage === 'content-review') states = ['done', 'done', 'failed', 'pending', 'pending']
    else if (stage === 'tech' || stage === 'tech-review') states = ['done', 'done', 'done', 'failed', 'pending']
    else states = ['done', 'done', 'done', 'done', 'pending']
  }
  return h('ol', { className: 'eduwork-extensions-steps' }, labels.map((key, index) => h('li', { key, className: 'eduwork-extensions-step eduwork-extensions-step-' + states[index] },
    (states[index] === 'done' ? '✓ ' : states[index] === 'failed' ? '! ' : '') + t(key))))
}

function SubmissionCard({ t, record, onOpen, onRevise }) {
  const status = record?.status
  const resubmittable = record?.canResubmit === true || (record?.canResubmit === undefined && ['needs-changes', 'rejected'].includes(status))
  const last = latestFeedback(record)
  const summary = last?.message || (Array.isArray(last?.items) && last.items.length ? last.items.join('；') : '')
  return h('article', { className: 'eduwork-extensions-submission' },
    h('div', { className: 'eduwork-extensions-submission-main' },
      h('div', { className: 'eduwork-extensions-submission-title' },
        h('strong', null, record?.titleZh || record?.name || ''),
        h(StatusChip, { t, status, label: record?.statusLabel }),
        record?.version && h('span', { className: 'eduwork-extensions-requirement' }, 'v' + record.version)),
      h('p', { className: 'eduwork-extensions-requirement' },
        [record?.name, record?.updatedAt ? `${t('updatedAt')} ${formatTime(record.updatedAt)}` : '', summary].filter(Boolean).join(' · '))),
    h('div', { className: 'eduwork-extensions-actions' },
      resubmittable
        ? h(Button, { onClick: () => onRevise(record) }, t('reviseButton'))
        : h(Button, { onClick: () => onOpen(record.id) }, t('view'))))
}

function SubmissionList({ api, t, compact, onOpen, onRevise, onNew, onViewAll, onRetry }) {
  const [state, setState] = useState({ loading: true, items: [], error: null })
  const load = async (isActive = () => true, refresh = false) => {
    if (refresh) setState(previous => ({ ...previous, loading: true, error: null }))
    const result = await api('list', {}, 30000)
    if (!isActive()) return
    if (result.ok) setState({ loading: false, items: Array.isArray(result.submissions) ? result.submissions : [], error: null, loaded: true })
    else setState({ loading: false, items: [], error: result, loaded: true })
  }
  useEffect(() => {
    let active = true
    void load(() => active)
    return () => { active = false }
  }, [])
  if (compact) {
    if (!state.loaded || state.error || (!state.loading && state.items.length === 0)) return null
    const rows = state.items.slice(0, 2)
    return h('div', { className: 'eduwork-extensions-mine-compact' },
      h('div', { className: 'eduwork-extensions-mine-head' },
        h('strong', null, `${t('mySubmissions')}${state.loading ? '' : ` · ${state.items.length}`}`),
        !state.loading && state.items.length > 2 && h(Button, { onClick: onViewAll }, t('viewAll'))),
      h('div', null, rows.map(record => h(SubmissionCard, { key: record.id, t, record, onOpen, onRevise }))))
  }
  return h('div', { className: 'eduwork-extensions-mine' },
    h('div', { className: 'eduwork-extensions-mine-head' },
      h('h2', { className: 'eduwork-extensions-group' }, t('mySubmissions')),
      h('div', { className: 'eduwork-extensions-actions' },
        h(Button, { disabled: state.loading, onClick: () => void load(undefined, true) }, t('refresh')),
        h(Button, { onClick: onNew }, t('submitNew')))),
    state.error && h('div', { className: 'eduwork-extensions-notice eduwork-extensions-notice-error', role: 'alert' },
      t('mineFailed') + ' ' + errorText(t, state.error) + ' ',
      h(Button, { onClick: () => void load(undefined, true) }, t('refresh'))),
    state.loading && h('p', { role: 'status' }, t('loadingMine')),
    !state.loading && !state.error && state.items.length === 0 && h('p', { className: 'eduwork-extensions-requirement' }, t('mineEmpty')),
    h('div', null, state.items.map(record => h(SubmissionCard, { key: record.id, t, record, onOpen, onRevise }))))
}

export function SubmissionHome({ api, t, onNew, onMine, onOpen, onRevise }) {
  return h('section', { className: 'eduwork-extensions-submit' },
    h('div', { className: 'eduwork-extensions-cta' },
      h('div', null,
        h('strong', null, t('submitCtaTitle')),
        h('p', null, t('submitIntro'))),
      h('div', { className: 'eduwork-extensions-cta-actions' },
        h(Button, { onClick: onMine }, t('mySubmissions')),
        h(Button, { onClick: onNew }, t('submitButton')))),
    h(SubmissionList, { api, t, compact: true, onOpen, onRevise, onNew }));
}

export function SafeModeNotice({ api, t }) {
  const [state, setState] = useState({ safe: false, recoveryAvailable: true, busy: false, confirm: false, done: false, error: null })
  useEffect(() => {
    let active = true
    void (async () => {
      const result = await api('recovery.status', {}, 15000)
      if (!active) return
      if (result.ok && result.safeMode === true) setState(previous => ({ ...previous, safe: true, recoveryAvailable: result.recoveryAvailable !== false }))
    })()
    return () => { active = false }
  }, [])
  if (!state.safe) return null
  const disable = async () => {
    if (state.busy) return
    setState(previous => ({ ...previous, busy: true, error: null }))
    const result = await api('recovery.disableOptionalBundles', {}, 30000)
    if (result.ok) setState(previous => ({ ...previous, busy: false, confirm: false, done: true }))
    else setState(previous => ({ ...previous, busy: false, error: result }))
  }
  return h('div', { className: 'eduwork-extensions-safemode', role: 'status' },
    h('strong', null, t('safeModeTitle')),
    h('p', null, t('safeModeIntro')),
    state.error && h('div', { className: 'eduwork-extensions-notice eduwork-extensions-notice-error', role: 'alert' }, errorText(t, state.error)),
    state.done
      ? h('div', { className: 'eduwork-extensions-notice eduwork-extensions-notice-ok', role: 'status' }, t('safeModeDone'))
      : state.recoveryAvailable === false ? null
        : !state.confirm
          ? h(Button, { disabled: state.busy, onClick: () => setState(previous => ({ ...previous, confirm: true })) }, t('safeModeDisable'))
          : h('div', { className: 'eduwork-extensions-confirm', role: 'alertdialog' },
              h('p', null, t('safeModeConfirm')),
              h('div', { className: 'eduwork-extensions-confirm-actions' },
                h(Button, { disabled: state.busy, onClick: () => setState(previous => ({ ...previous, confirm: false })) }, t('cancel')),
                h(Button, { disabled: state.busy, onClick: () => void disable() }, state.busy ? t('submitting') : t('safeModeConfirmYes')))))
}

export function SubmissionMine({ api, t, onBack, onOpen, onRevise, onNew }) {
  return h('div', { className: 'eduwork-extensions-subpage' },
    h('div', { className: 'eduwork-extensions-back' }, h(Button, { onClick: onBack }, '← ' + t('back'))),
    h('p', { className: 'eduwork-extensions-requirement' }, t('resubmitHint')),
    h(SubmissionList, { api, t, compact: false, onOpen, onRevise, onNew }))
}

export function SubmissionDetail({ api, t, id, onBack, onRevise }) {
  const [state, setState] = useState({ loading: true, record: null, loadError: null })
  const [actionError, setActionError] = useState(null)
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)
  const [note, setNote] = useState('')
  const [confirmWithdraw, setConfirmWithdraw] = useState(false)

  const load = async () => {
    const result = await api('get', { id }, 30000)
    if (result.ok) setState({ loading: false, record: recordOf(result), loadError: null })
    else setState(previous => ({ ...previous, loading: false, loadError: result }))
    return result
  }
  useEffect(() => {
    let active = true
    void (async () => {
      const result = await api('get', { id }, 30000)
      if (!active) return
      if (result.ok) setState({ loading: false, record: recordOf(result), loadError: null })
      else setState(previous => ({ ...previous, loading: false, loadError: result }))
    })()
    return () => { active = false }
  }, [id])

  if (state.loading && !state.record) {
    return h('div', { className: 'eduwork-extensions-subpage' },
      h('div', { className: 'eduwork-extensions-back' }, h(Button, { onClick: onBack }, '← ' + t('backToMine'))),
      h('p', { role: 'status' }, t('detailLoading')))
  }
  if (!state.record) {
    return h('div', { className: 'eduwork-extensions-subpage' },
      h('div', { className: 'eduwork-extensions-back' }, h(Button, { onClick: onBack }, '← ' + t('backToMine'))),
      h('div', { className: 'eduwork-extensions-notice eduwork-extensions-notice-error', role: 'alert' },
        t('detailFailed') + (state.loadError ? ' ' + errorText(t, state.loadError) : '')),
      h(Button, { onClick: () => { setState({ loading: true, record: null, loadError: null }); void load() } }, t('refresh')))
  }
  const record = state.record
  const status = record.status
  const resubmittable = record.canResubmit === true || (record.canResubmit === undefined && ['needs-changes', 'rejected'].includes(status))
  const commentable = record.canComment === true || (record.canComment === undefined && status !== 'withdrawn')
  const withdrawable = record.canWithdraw === true || (record.canWithdraw === undefined && !['published', 'withdrawn', 'rejected'].includes(status))

  const applyRecord = result => {
    const record = recordOf(result)
    if (record && typeof record === 'object' && record.id) setState(previous => ({ ...previous, record }))
    else void load()
  }
  const sendNote = async () => {
    const message = note.trim()
    if (!message || busy) return
    setBusy(true); setActionError(null); setNotice('')
    const result = await api('comment', { id, message }, 30000)
    if (result.ok) { setNote(''); setNotice(t('commentSent')); applyRecord(result) }
    else setActionError(result)
    setBusy(false)
  }
  const withdraw = async () => {
    if (busy) return
    setBusy(true); setActionError(null); setNotice('')
    const result = await api('withdraw', { id }, 30000)
    if (result.ok) { setConfirmWithdraw(false); setNotice(t('withdrawDone')); applyRecord(result) }
    else setActionError(result)
    setBusy(false)
  }

  return h('div', { className: 'eduwork-extensions-subpage' },
    h('div', { className: 'eduwork-extensions-back' }, h(Button, { onClick: onBack }, '← ' + t('backToMine'))),
    h('h2', { className: 'eduwork-extensions-detail-title' },
      record.titleZh || record.name || '',
      h(StatusChip, { t, status, label: record.statusLabel }),
      record.version && h('span', { className: 'eduwork-extensions-requirement' }, ' v' + record.version)),
    h('p', { className: 'eduwork-extensions-requirement' },
      [record.name, record.updatedAt ? `${t('updatedAt')} ${formatTime(record.updatedAt)}` : ''].filter(Boolean).join(' · ')),
    record.id && h('p', { className: 'eduwork-extensions-requirement' }, `${t('submissionId')}：${record.id}`),
    status === 'published' && h('div', { className: 'eduwork-extensions-notice eduwork-extensions-notice-ok', role: 'status' }, t('publishedNotice')),
    status === 'unpublished' && h('div', { className: 'eduwork-extensions-notice', role: 'status' }, t('unpublishedNotice')),
    status === 'withdrawn' && h('div', { className: 'eduwork-extensions-notice', role: 'status' }, t('withdrawnNotice')),
    status === 'rejected' && h('div', { className: 'eduwork-extensions-notice eduwork-extensions-notice-error', role: 'status' }, t('rejectedNotice')),
    status === 'needs-changes' && h('div', { className: 'eduwork-extensions-notice', role: 'status' }, t('needsChangesNotice')),
    actionError && h('div', { className: 'eduwork-extensions-notice eduwork-extensions-notice-error', role: 'alert' }, errorText(t, actionError)),
    notice && h('div', { className: 'eduwork-extensions-notice eduwork-extensions-notice-ok', role: 'status' }, notice),
    h('h3', { className: 'eduwork-extensions-group' }, t('timelineTitle')),
    h(StepBar, { t, record }),
    h('h3', { className: 'eduwork-extensions-group' }, t('feedbackTitle2')),
    h(FeedbackList, { t, record }),
    resubmittable && h('div', { className: 'eduwork-extensions-detail-actions' },
      h(Button, { disabled: busy, onClick: () => onRevise(record) }, t('reviseButton'))),
    commentable && !resubmittable && h('div', { className: 'eduwork-extensions-comment' },
      h('textarea', { rows: 3, maxLength: 2000, value: note, disabled: busy, placeholder: t('commentPlaceholder'), onChange: event => setNote(event.target.value) }),
      h('div', { className: 'eduwork-extensions-form-actions' },
        h(Button, { disabled: busy || !note.trim(), onClick: () => void sendNote() }, busy ? t('submitting') : t('sendComment')))),
    commentable && resubmittable && h('div', { className: 'eduwork-extensions-comment' },
      h('textarea', { rows: 2, maxLength: 2000, value: note, disabled: busy, placeholder: t('commentPlaceholder'), onChange: event => setNote(event.target.value) }),
      h('div', { className: 'eduwork-extensions-form-actions' },
        h(Button, { disabled: busy || !note.trim(), onClick: () => void sendNote() }, busy ? t('submitting') : t('sendComment')))),
    withdrawable && h('div', { className: 'eduwork-extensions-detail-actions' },
      !confirmWithdraw
        ? h(Button, { disabled: busy, onClick: () => setConfirmWithdraw(true) }, t('withdrawButton'))
        : h('div', { className: 'eduwork-extensions-confirm', role: 'alertdialog' },
            h('p', null, t('withdrawConfirm')),
            h('div', { className: 'eduwork-extensions-confirm-actions' },
              h(Button, { disabled: busy, onClick: () => setConfirmWithdraw(false) }, t('cancel')),
              h(Button, { disabled: busy, onClick: () => void withdraw() }, t('withdrawButton'))))))
}

export function SubmissionForm({ api, t, reviseId, onCancel, onDone }) {
  const [fields, setFields] = useState(() => blankFields())
  const [files, setFiles] = useState({ source: null, icon: null, screenshots: [] })
  const [loading, setLoading] = useState(Boolean(reviseId))
  const [loadError, setLoadError] = useState(null)
  const [error, setError] = useState(null)
  const [busy, setBusy] = useState(false)
  const [progress, setProgress] = useState(0)
  const [phase, setPhase] = useState('')
  const disabled = busy || loading

  useEffect(() => {
    if (!reviseId) return undefined
    let active = true
    void (async () => {
      const result = await api('get', { id: reviseId }, 30000)
      if (!active) return
      if (!result.ok) { setLoadError(result); setLoading(false); return }
      const record = recordOf(result)
      setFields(blankFields(record?.fields ?? record?.submission?.fields ?? record ?? {}))
      setLoading(false)
    })()
    return () => { active = false }
  }, [reviseId])

  const field = (key, value) => setFields(previous => ({ ...previous, [key]: value }))
  const permission = (key, value) => setFields(previous => ({ ...previous, permissions: { ...previous.permissions, [key]: value } }))
  const selfTest = (key, value) => setFields(previous => ({ ...previous, selfTest: { ...previous.selfTest, [key]: value } }))
  const togglePlatform = (name, checked) => setFields(previous => {
    const current = new Set(previous.selfTest.platforms)
    if (checked) current.add(name); else current.delete(name)
    return { ...previous, selfTest: { ...previous.selfTest, platforms: [...current] } }
  })

  const pickFile = (kind, fileList) => {
    setError(null)
    const picked = [...(fileList ?? [])]
    if (!picked.length) return
    if (kind === 'screenshot') {
      if (picked.length > LIMITS.screenshots) { setError({ ok: false, code: 'TOO_MANY_FILES', message: t('error_TOO_MANY_FILES') }); return }
      const invalid = picked.map(file => checkFile(kind, file, t)).find(Boolean)
      if (invalid) { setError({ ok: false, code: 'INVALID_FILE', message: invalid }); return }
      setFiles(previous => ({ ...previous, screenshots: picked.map(file => ({ file, name: file.name, size: file.size })) }))
    } else {
      const file = picked[0]
      const invalid = checkFile(kind, file, t)
      if (invalid) { setError({ ok: false, code: 'INVALID_FILE', message: invalid }); return }
      setFiles(previous => ({ ...previous, [kind]: { file, name: file.name, size: file.size } }))
    }
  }

  const validate = () => {
    const required = { name: 'fieldName', version: 'fieldVersion', titleZh: 'fieldTitleZh', titleEn: 'fieldTitleEn', descriptionZh: 'fieldDescZh', descriptionEn: 'fieldDescEn', author: 'fieldAuthor', license: 'fieldLicense', homepage: 'fieldHomepage', changelog: 'fieldChangelog', enginesDsh: 'fieldEngines', usage: 'fieldUsage' }
    for (const [key, label] of Object.entries(required)) if (!String(fields[key] ?? '').trim()) return `${t('fixErrors')} ${t(label)}`
    if (!PACKAGE.test(fields.name.trim())) return t('errPackageName')
    if (!SEMVER.test(fields.version.trim())) return t('errVersion')
    if (!/^https?:\/\//i.test(fields.homepage.trim())) return t('errHomepage')
    if (!fields.selfTest.testedVersion.trim()) return t('fixErrors') + ' ' + t('fieldTestedVersion')
    if (!fields.selfTest.platforms.length) return t('errPlatforms')
    if (!reviseId && !files.source) return t('errSource')
    return null
  }

  const uploadEntry = async (kind, entry, addBytes) => {
    const begin = await api('upload.begin', { kind, name: entry.name, size: entry.size }, 20000)
    if (!begin.ok) throw begin
    const uploadId = begin.uploadId
    const buffer = new Uint8Array(await entry.file.arrayBuffer())
    if (buffer.length !== entry.size) {
      await api('upload.abort', { uploadId }, 5000)
      throw { ok: false, code: 'INVALID_FILE', message: '' }
    }
    let offset = 0
    while (offset < buffer.length) {
      const chunk = buffer.subarray(offset, offset + Math.min(UPLOAD_CHUNK, buffer.length - offset))
      const result = await api('upload.chunk', { uploadId, data: base64Of(chunk) }, 30000)
      if (!result.ok) { await api('upload.abort', { uploadId }, 5000); throw result }
      offset += chunk.length
      addBytes(chunk.length)
    }
    const finish = await api('upload.finish', { uploadId }, 20000)
    if (!finish.ok) { await api('upload.abort', { uploadId }, 5000); throw finish }
    return uploadId
  }

  const submit = async () => {
    if (busy) return
    const problem = validate()
    if (problem) { setError({ ok: false, code: 'INVALID_FIELDS', message: problem }); return }
    setBusy(true); setError(null); setProgress(0); setPhase(t('uploading'))
    try {
      const entries = []
      if (files.source) entries.push({ slot: 'source', kind: 'source', entry: files.source })
      if (files.icon) entries.push({ slot: 'icon', kind: 'icon', entry: files.icon })
      files.screenshots.forEach(entry => entries.push({ slot: 'screenshot', kind: 'screenshot', entry }))
      const total = entries.reduce((sum, item) => sum + item.entry.size, 0)
      let sent = 0
      const uploads = {}
      const addBytes = count => { sent += count; if (total > 0) setProgress(Math.min(99, Math.round(sent / total * 100))) }
      for (const item of entries) {
        const uploadId = await uploadEntry(item.kind, item.entry, addBytes)
        if (item.slot === 'screenshot') (uploads.screenshots ??= []).push(uploadId)
        else uploads[item.slot] = uploadId
      }
      setProgress(100); setPhase(t('submitting'))
      const submission = {
        ...fields,
        name: fields.name.trim(), version: fields.version.trim(), titleZh: fields.titleZh.trim(), titleEn: fields.titleEn.trim(),
        descriptionZh: fields.descriptionZh.trim(), descriptionEn: fields.descriptionEn.trim(), author: fields.author.trim(),
        license: fields.license.trim(), homepage: fields.homepage.trim(), repositoryUrl: fields.repositoryUrl.trim(),
        changelog: fields.changelog.trim(), enginesDsh: fields.enginesDsh.trim(), usage: fields.usage.trim(),
      }
      const payload = reviseId
        ? { id: reviseId, submission, ...(entries.length ? { uploads } : {}) }
        : { submission, uploads }
      const result = await api(reviseId ? 'revise' : 'create', payload, 120000)
      if (!result.ok) { setError(result); return }
      onDone(result)
    } catch (caught) {
      setError(caught && typeof caught === 'object' && 'ok' in caught ? caught : { ok: false, code: 'LOCAL_ERROR', message: '' })
    } finally {
      setBusy(false); setPhase('')
    }
  }

  const input = (key, label, options = {}) => h('label', { key, className: 'eduwork-extensions-field' + (options.wide ? ' eduwork-extensions-field-wide' : '') },
    h('span', null, t(label), options.optional ? null : h('span', { className: 'eduwork-extensions-req' }, ' *')),
    options.multiline
      ? h('textarea', { rows: options.rows ?? 3, value: fields[key], placeholder: options.placeholder ?? '', disabled, onChange: event => field(key, event.target.value) })
      : h('input', { type: 'text', value: fields[key], placeholder: options.placeholder ?? '', disabled, onChange: event => field(key, event.target.value) }),
    options.hint && h('small', { className: 'eduwork-extensions-hint' }, t(options.hint)))

  const permissionBox = (key, label) => h('label', { key, className: 'eduwork-extensions-check' },
    h('input', { type: 'checkbox', checked: fields.permissions[key], disabled, onChange: event => permission(key, event.target.checked) }),
    h('span', null, t(label)))

  const fileField = (kind, label, accept, hint, multiple = false, selected = '') => h('label', { key: kind, className: 'eduwork-extensions-field' + (multiple ? ' eduwork-extensions-field-wide' : '') },
    h('span', null, t(label)),
    h('input', { type: 'file', accept, multiple, disabled, onChange: event => { pickFile(kind, event.target.files); event.target.value = '' } }),
    h('small', { className: 'eduwork-extensions-hint' }, t(hint)),
    selected && h('small', { className: 'eduwork-extensions-file' }, selected))

  if (loading) {
    return h('div', { className: 'eduwork-extensions-subpage' },
      h('div', { className: 'eduwork-extensions-back' }, h(Button, { onClick: onCancel }, '← ' + t('back'))),
      h('p', { role: 'status' }, t('formLoading')))
  }
  if (loadError) {
    return h('div', { className: 'eduwork-extensions-subpage' },
      h('div', { className: 'eduwork-extensions-back' }, h(Button, { onClick: onCancel }, '← ' + t('back'))),
      h('div', { className: 'eduwork-extensions-notice eduwork-extensions-notice-error', role: 'alert' }, t('formLoadFailed') + ' ' + errorText(t, loadError)))
  }

  return h('div', { className: 'eduwork-extensions-subpage' },
    h('div', { className: 'eduwork-extensions-back' }, h(Button, { onClick: onCancel }, '← ' + t('back'))),
    h('h2', null, t(reviseId ? 'formTitleRevise' : 'formTitleCreate')),
    h('p', { className: 'eduwork-extensions-requirement' }, t('formNote')),
    reviseId && h('p', { className: 'eduwork-extensions-requirement' }, t('hintKeepFiles')),
    error && h('div', { className: 'eduwork-extensions-notice eduwork-extensions-notice-error', role: 'alert' }, errorText(t, error)),
    (busy || phase) && h('p', { role: 'status' }, `${phase}${phase === t('uploading') ? ' ' + progress + '%' : ''}`),
    h('div', { className: 'eduwork-extensions-form' },
      input('name', 'fieldName', { hint: 'hintName' }), input('version', 'fieldVersion', { hint: 'hintVersion' }),
      input('titleZh', 'fieldTitleZh'), input('titleEn', 'fieldTitleEn'),
      input('descriptionZh', 'fieldDescZh', { multiline: true, wide: true, rows: 2 }),
      input('descriptionEn', 'fieldDescEn', { multiline: true, wide: true, rows: 2 }),
      input('author', 'fieldAuthor'), input('license', 'fieldLicense', { placeholder: 'MIT / MulanPSL-2.0' }),
      input('homepage', 'fieldHomepage', { placeholder: 'https://' }), input('repositoryUrl', 'fieldRepository', { placeholder: 'https://', optional: true }),
      input('enginesDsh', 'fieldEngines', { hint: 'hintEngines' }), input('changelog', 'fieldChangelog', { multiline: true, wide: true, rows: 2 }),
      input('usage', 'fieldUsage', { multiline: true, wide: true, rows: 3 }),
      fileField('source', 'fieldSource', '.zip', 'hintSource', true, files.source ? t('selectedFile') + files.source.name + ' (' + sizeText(files.source.size) + ')' : ''),
      fileField('icon', 'fieldIcon', '.svg,.png,.jpg,.jpeg,.webp', 'hintIcon', false, files.icon ? t('selectedFile') + files.icon.name + ' (' + sizeText(files.icon.size) + ')' : ''),
      fileField('screenshot', 'fieldScreenshots', 'image/png,image/jpeg,image/webp', 'hintScreenshots', true, files.screenshots.length ? t('selectedFile') + files.screenshots.map(item => item.name).join('、') : '')),
    h('h3', { className: 'eduwork-extensions-group' }, t('fieldPermissions')),
    h('div', { className: 'eduwork-extensions-checks' },
      permissionBox('network', 'permNetwork'), permissionBox('files', 'permFiles'), permissionBox('commands', 'permCommands'),
      permissionBox('credentials', 'permCredentials'), permissionBox('dataUpload', 'permData'), permissionBox('background', 'permBackground'),
      permissionBox('notifications', 'permNotifications')),
    (fields.permissions.network || fields.permissions.files || fields.permissions.dataUpload) && h('div', { className: 'eduwork-extensions-form' },
      fields.permissions.network && h('label', { className: 'eduwork-extensions-field' }, h('span', null, t('permNetworkTargetsLabel')),
        h('input', { type: 'text', value: fields.permissions.networkTargets, disabled, placeholder: t('phNetworkTargets'), onChange: event => permission('networkTargets', event.target.value) })),
      fields.permissions.files && h('label', { className: 'eduwork-extensions-field' }, h('span', null, t('permFileScopeLabel')),
        h('input', { type: 'text', value: fields.permissions.fileScope, disabled, placeholder: t('phFileScope'), onChange: event => permission('fileScope', event.target.value) })),
      fields.permissions.dataUpload && h('label', { className: 'eduwork-extensions-field eduwork-extensions-field-wide' }, h('span', null, t('permDataDestinationLabel')),
        h('input', { type: 'text', value: fields.permissions.dataDestination, disabled, placeholder: t('phDataDestination'), onChange: event => permission('dataDestination', event.target.value) }))),
    h('h3', { className: 'eduwork-extensions-group' }, t('fieldSelfTest')),
    h('div', { className: 'eduwork-extensions-form' },
      h('label', { className: 'eduwork-extensions-field' }, h('span', null, t('fieldTestedVersion'), h('span', { className: 'eduwork-extensions-req' }, ' *')),
        h('input', { type: 'text', value: fields.selfTest.testedVersion, disabled, placeholder: '0.1.0-dev.20270101.4', onChange: event => selfTest('testedVersion', event.target.value) })),
      h('label', { className: 'eduwork-extensions-field' }, h('span', null, t('fieldPlatforms'), h('span', { className: 'eduwork-extensions-req' }, ' *')),
        h('div', { className: 'eduwork-extensions-checks' },
          h('label', { className: 'eduwork-extensions-check' }, h('input', { type: 'checkbox', disabled, checked: fields.selfTest.platforms.includes('windows'), onChange: event => togglePlatform('windows', event.target.checked) }), h('span', null, t('platformWindows'))),
          h('label', { className: 'eduwork-extensions-check' }, h('input', { type: 'checkbox', disabled, checked: fields.selfTest.platforms.includes('uos'), onChange: event => togglePlatform('uos', event.target.checked) }), h('span', null, t('platformUos'))))),
      h('label', { className: 'eduwork-extensions-field' }, h('span', null, t('fieldUosSupport')),
        h('select', { value: fields.selfTest.uosSupport, disabled, onChange: event => selfTest('uosSupport', event.target.value) },
          h('option', { value: 'untested' }, t('uosUntested')), h('option', { value: 'tested' }, t('uosTested')), h('option', { value: 'unsupported' }, t('uosUnsupported')))),
      h('label', { className: 'eduwork-extensions-field eduwork-extensions-field-wide' }, h('span', null, t('fieldKnownIssues')),
        h('textarea', { rows: 2, value: fields.selfTest.knownIssues, disabled, placeholder: t('phKnownIssues'), onChange: event => selfTest('knownIssues', event.target.value) }))),
    h('div', { className: 'eduwork-extensions-form-actions' },
      h(Button, { disabled: busy, onClick: onCancel }, t('cancel')),
      h(Button, { disabled: busy, onClick: () => void submit() }, busy ? (phase || t('submitting')) : t('submitAction'))))
}
