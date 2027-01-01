import { z } from 'zod'
const pkg = '@eduwork/dsh-client-ui-extensions'
// File bytes are chunked (128 KiB raw per call) so this bounded envelope never
// carries a whole archive. Results may include the submitter's submission list.
const strict = (name, schema) => ({ mode: 'strict', typeSymbol: `${pkg}#${name}`, schema, create: () => schema })
export const TYPERT = {
  package: pkg, face: 'host', schemas: [],
  invocations: [{
    id: `${pkg}#cppuPluginSubmissions/request`, service: 'cppuPluginSubmissions', namespace: 'cppuPluginSubmissions', method: 'request',
    invocation: { kind: 'direct' },
    parameters: [{ name: 'request', wire: 'request', source: 'json', codec: strict('SubmissionRequest', z.string().max(500000)) }],
    result: strict('SubmissionResult', z.string().max(4000000)),
    sourceLocation: { file: 'dsh-plugins/client-ui-extensions/lib/index.js', line: 1, column: 1 },
  }],
  model: { services: [], events: [], objects: [] },
}
export default TYPERT
