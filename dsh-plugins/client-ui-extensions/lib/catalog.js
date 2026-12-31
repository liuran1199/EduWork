// Product metadata only: no activation state, executable paths or credentials.
// Assembly admits an entry only after its published npm lock is available.
export const extensions = Object.freeze([
  { name: '@deepseek-ai/dsh-client-ui-connectors', defaultEnabled: true,
    group: 'connectors',
    title: { zh: '连接器', en: 'Connectors' },
    description: { zh: '连接官方连接器与自定义 MCP 服务器，为智能体接入外部服务。', en: 'Connect the official connectors and custom MCP servers so the agent can reach external services.' },
    requirement: { zh: '自定义 MCP 服务器会访问你填写的地址；请只添加你了解并信任的服务，不要接入未经授权的数据源。', en: 'A custom MCP server is contacted at the address you enter; add only services you know and trust.' },
    entry: { zh: '在插件页顶部的「连接器」标签中打开官方连接器与自定义 MCP 服务器。', en: 'Open the official connectors and custom MCP servers from the Connectors tab at the top of the Plugins page.' },
    documentation: 'https://github.com/deepseek-ai/deepseek-harness/tree/main/packages/experimental/client-ui-connectors',
  },
  { name: '@deepseek-ai/dsh-experimental-plugin-market-bundle', defaultEnabled: true,
    group: 'market',
    title: { zh: '警大插件市场', en: 'CPPU plugin market' },
    description: { zh: '浏览并安装学校审核发布的插件和技能；索引由学校维护。', en: 'Browse and install plugins and skills reviewed by the school; the index is maintained by the school.' },
    requirement: { zh: '插件来自学校审核的索引；安装第三方内容前请核对来源。遇到问题可在本页关闭或反馈。', en: 'Plugins come from the school-reviewed index; check the source before installing third-party content.' },
    entry: { zh: '在插件页顶部的「发现」标签中浏览学校审核的插件与技能。', en: 'Browse school-reviewed plugins and skills from the Discover tab at the top of the Plugins page.' },
    documentation: 'https://github.com/deepseek-ai/deepseek-harness/tree/main/packages/experimental/plugin-market-bundle',
  },
  { name: '@eduwork/dsh-message-edit', defaultEnabled: true,
    title: { zh: '编辑消息', en: 'Edit messages' },
    description: { zh: '编辑已发送的消息并重新开始这一轮，原会话保留在归档中。', en: 'Edit a sent message and restart from that turn, keeping the original conversation in the archive.' },
  },
  { name: '@eduwork/dsh-auto-approval', defaultEnabled: false,
    title: { zh: '自动审批', en: 'Automatic approval' },
    description: { zh: '配置决策服务并选择自动审批权限模式后，审查越出沙箱的申请；拿不准时仍由你确认。', en: 'With a decision service configured and its permission preset selected, review sandbox escalation requests and ask you when uncertain.' },
    requirement: { zh: '前提：先配置决策服务，并选择自动审批权限预设。', en: 'Requires a configured decision service and its automatic-approval permission preset.' },
  },
  { name: '@eduwork/dsh-diagram', defaultEnabled: false,
    title: { zh: '画图（draw.io）', en: 'Diagrams (draw.io)' },
    description: { zh: '在侧栏离线编辑 draw.io 图，让智能体读写图形、检查布局并导出图片。', en: 'Edit draw.io diagrams offline in the sidebar and let the agent read, edit, check and export them.' },
  },
  { name: '@eduwork/dsh-verymath', defaultEnabled: false,
    title: { zh: 'VeryMath 数学科研', en: 'VeryMath' },
    description: { zh: '按需加载官方数学工作流程，查看环境、维护术语库和论文依赖图。', en: 'Select official math workflows, check local tools, edit glossaries and explore paper dependencies.' },
    requirement: { zh: '适合数学科研；部分工作流需要本机环境或额外工具。', en: 'For mathematical research; some workflows need local tools or an extra environment.' },
  },
  { name: '@eduwork/dsh-annotation', defaultEnabled: true,
    title: { zh: '批注', en: 'Annotations' },
    description: { zh: '选中回复中的文字，添加批注并随下一条消息发送。', en: 'Select text in a reply and send annotations with your next message.' },
  },
  { name: '@eduwork/dsh-side-chat', defaultEnabled: true,
    title: { zh: '侧聊', en: 'Side chat' },
    description: { zh: '围绕某条回复展开独立讨论；也可配合批注从选中文字进入。', en: 'Discuss a reply separately, or start from selected text when Annotations is enabled.' },
  },
  { name: '@eduwork/dsh-literature', defaultEnabled: true,
    title: { zh: '文献检索', en: 'Literature search' },
    description: { zh: '检索学术文献，连接 arXiv、DBLP 等来源。', en: 'Search academic literature from sources including arXiv and DBLP.' },
    requirement: { zh: '需联网访问 arXiv、DBLP 等来源；付费全文能否下载取决于来源。', en: 'Uses networked sources such as arXiv and DBLP; access to paywalled full text depends on the source.' },
  },
  { name: '@eduwork/dsh-mail', defaultEnabled: true,
    title: { zh: '邮件助手', en: 'Mail assistant' },
    description: { zh: '配置邮箱后按授权处理邮件；加载插件本身不会开启收取邮件。', en: 'Work with email after account setup and authorization. Loading the plugin does not enable mail retrieval.' },
    requirement: { zh: '前提：在设置中配置邮箱账号与授权密码；加载插件不会自动开启收信。', en: 'Requires an account and authorization password in Settings; loading the plugin does not start mail retrieval.' },
  },
  { name: '@eduwork/dsh-remote-access', defaultEnabled: true,
    title: { zh: '远程访问', en: 'Remote access' },
    description: { zh: '通过浏览器访问本机工作区；需在设置中启用连接并由本机确认配对。', en: 'Access this workspace from a browser. Enable the connection in settings and approve pairing locally.' },
    requirement: { zh: '前提：先在设置中配置中继并启用连接，由本机确认配对。', en: 'Requires a configured relay and an enabled connection in Settings; pairing is approved on this computer.' },
  },
  { name: '@eduwork/dsh-external-agents', defaultEnabled: false,
    title: { zh: '外部智能体', en: 'External agents' },
    description: { zh: '连接本机 Codex、Cursor 或其他 ACP 智能体，在当前对话中委派任务。', en: 'Connect local Codex, Cursor or other ACP agents and delegate tasks from the current conversation.' },
    requirement: { zh: '前提：本机安装并登录受支持的 Codex、Claude 等 CLI。', en: 'Requires a supported Codex, Claude or other CLI installed and signed in on this computer.' },
    documentation: 'https://github.com/ECNU/EduWork/tree/main/packages/dsh-external-agents',
  },
].map(row => Object.freeze({ group: 'tools', documentation: `https://github.com/ECNU/EduWork/tree/main/packages/${row.name.split('/')[1]}`, ...row })))

// Fixed display order of the JDwork extension page. Rows without a matching
// group are dropped by groupedRows, never guessed into a bucket.
export const groupOrder = Object.freeze(['tools', 'connectors', 'market'])

export function groupedRows(rows) {
  return groupOrder.map(group => ({ group, rows: rows.filter(row => row.group === group) }))
}

// Task-oriented starter packs for the EduWork extensions tab. These are
// suggestions only: nothing is enabled until the user clicks, and every item
// still goes through the native plugin manager with its own state/permissions.
export const extensionPacks = Object.freeze([
  {
    id: 'research',
    title: { zh: '科研', en: 'Research' },
    description: { zh: '文献检索、数学科研与图表绘制，按需启用。', en: 'Literature search, math research and diagramming, enabled only when you choose.' },
    extensions: ['@eduwork/dsh-literature', '@eduwork/dsh-verymath', '@eduwork/dsh-diagram'],
  },
  {
    id: 'office',
    title: { zh: '办公', en: 'Office' },
    description: { zh: '配置邮箱后，用邮件助手查信、起草和发信。', en: 'Read, draft and send mail after you configure an account.' },
    extensions: ['@eduwork/dsh-mail'],
  },
  {
    id: 'remote',
    title: { zh: '远程', en: 'Remote' },
    description: { zh: '配好中继后，可在手机或另一台电脑的浏览器继续会话。', en: 'After a relay is configured, continue a session from a phone or another browser.' },
    extensions: ['@eduwork/dsh-remote-access'],
  },
])

// The edition's built-in plugins (distribution.json → plugins[]), shown in the
// tools group. enterprise-oidc is listed read-only: disabling it would break
// sign-in, and the product never seeds a profile row for it.
export const builtins = Object.freeze([
  { id: 'cppu-policy-search', title: { zh: '知识搜索', en: 'Knowledge search' },
    description: { zh: '在对话中检索学校制度、办事流程与通知公告。', en: 'Search school policies, procedures and notices from the conversation.' } },
  { id: 'cppu-data-query', title: { zh: '数据查询', en: 'Data query' },
    description: { zh: '查询与本人相关的校内数据（当前接入一网通办办件、待办与详情）。', en: 'Query campus data related to you (onestop items, to-dos and details).' } },
  { id: 'cppu-default-calendar', title: { zh: '校历', en: 'Academic calendar' },
    description: { zh: '默认订阅学校校历，在日历中查看学期与假期安排。', en: 'Subscribe to the school calendar by default and see terms and holidays.' } },
  { id: 'cppu-desktop-pet', title: { zh: '桌宠', en: 'Desktop pet' },
    description: { zh: '桌面小宠物，随工作台一起显示。', en: 'A desktop companion shown alongside the workbench.' } },
  { id: 'enterprise-oidc', title: { zh: '统一身份认证', en: 'Enterprise sign-in (OIDC)' },
    description: { zh: '登录所依赖的身份认证，由学校部署管理，不可关闭。', en: 'Sign-in depends on this deployment-managed plugin; it cannot be disabled.' } },
])
