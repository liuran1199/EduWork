// The catalog must remain available when every optional bundle is disabled.
// All lifecycle changes still go through the official pluginManager service.
import { Remote, TypertRemoteService } from '@deepseek-ai/dsh-typert-protocol'
import { createSubmissionBridge } from './submission-service.js'

export const name = 'eduwork-ui-extensions'
const initializers = []

// Host-side capability for the school plugin submission form. The renderer
// talks to this service over DSH's same-origin Typert transport; the Host uses
// the signed-in OIDC profile to call the school API (the token never crosses
// into the renderer). OIDC is looked up lazily so this always-loaded plugin
// still starts when sign-in services are not ready yet.
export class EduworkUiExtensions extends TypertRemoteService {
  constructor(ctx, config = {}) {
    super(ctx, 'cppuPluginSubmissions')
    for (const initialize of initializers) initialize.call(this)
    this.submissions = createSubmissionBridge({
      getAccounts: () => ctx.get?.('oidcAccounts') ?? ctx.oidcAccounts,
      profileID: config.profileID || undefined,
      gatewayUrl: config.gatewayUrl || undefined,
    })
    ctx.effect(() => () => this.submissions.dispose())
  }
  request(request) {
    return this.submissions.request(typeof request === 'string' ? request : '')
  }
}
Remote('request')(EduworkUiExtensions.prototype.request, {
  kind: 'method', name: 'request', static: false, private: false,
  addInitializer(initialize) { initializers.push(initialize) },
})
export default EduworkUiExtensions
