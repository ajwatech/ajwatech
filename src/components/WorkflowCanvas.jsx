import { Zap, Sliders, Sparkles, Database, Bell, Clock, Check } from './Icons.jsx'

const nodes = [
  { id: 'trigger', label: 'Webhook', sub: 'New lead', icon: Zap, tone: 'pink', x: 28, y: 96 },
  { id: 'edit', label: 'Edit Fields', sub: 'Clean data', icon: Sliders, tone: 'gray', x: 190, y: 96 },
  { id: 'ai', label: 'AI Agent', sub: 'Qualify lead', icon: Sparkles, tone: 'violet', x: 352, y: 96 },
  { id: 'crm', label: 'CRM', sub: 'Create contact', icon: Database, tone: 'blue', x: 514, y: 96 },
  { id: 'notify', label: 'Slack', sub: 'Notify team', icon: Bell, tone: 'orange', x: 514, y: 226 },
  { id: 'report', label: 'Report', sub: 'Weekly digest', icon: Clock, tone: 'green', x: 352, y: 226 },
]

const connections = [
  ['trigger', 'edit'],
  ['edit', 'ai'],
  ['ai', 'crm'],
  ['crm', 'notify'],
  ['notify', 'report'],
]

const log = [
  { label: 'Webhook', time: '0ms', state: 'done' },
  { label: 'Edit Fields', time: '12ms', state: 'done' },
  { label: 'AI Agent', time: '840ms', state: 'done' },
  { label: 'CRM', time: '1.1s', state: 'done' },
  { label: 'Slack', time: '1.2s', state: 'done' },
]

export default function WorkflowCanvas() {
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]))

  return (
    <div className="workflow-canvas" aria-hidden="true">
      <div className="canvas-window">
        <div className="canvas-chrome">
          <span className="canvas-dots"><i /><i /><i /></span>
          <span className="canvas-url">ajwatech.app / workflows / lead-onboarding</span>
          <span className="canvas-tab">Editor</span>
        </div>

        <div className="canvas-body">
          <aside className="canvas-rail">
            <span className="rail-logo">A</span>
            {['Workflows', 'Executions', 'Credentials', 'Settings'].map((item, i) => (
              <span key={item} className={`rail-item${i === 0 ? ' active' : ''}`}>
                <i />
              </span>
            ))}
          </aside>

          <div className="canvas-main">
            <div className="canvas-head">
              <div>
                <span className="canvas-kicker">WORKFLOW</span>
                <strong>Lead onboarding</strong>
              </div>
              <span className="canvas-execute"><Zap size={12} /> Test workflow</span>
            </div>

            <div className="canvas-grid">
              <svg className="canvas-lines" viewBox="0 0 700 340" preserveAspectRatio="none">
                {connections.map(([from, to]) => {
                  const a = byId[from]
                  const b = byId[to]
                  const x1 = a.x + 118
                  const y1 = a.y + 28
                  const x2 = b.x
                  const y2 = b.y + 28
                  return (
                    <path
                      key={`${from}-${to}`}
                      d={`M ${x1} ${y1} C ${x1 + 34} ${y1}, ${x2 - 34} ${y2}, ${x2} ${y2}`}
                      className="canvas-line"
                    />
                  )
                })}
              </svg>

              {nodes.map((n) => (
                <div key={n.id} className="canvas-node" style={{ left: n.x, top: n.y }}>
                  <span className={`canvas-node-icon tone-${n.tone}`}><n.icon size={16} /></span>
                  <span className="canvas-node-copy">
                    <strong>{n.label}</strong>
                    <small>{n.sub}</small>
                  </span>
                  <span className="canvas-node-more">···</span>
                </div>
              ))}

              <div className="canvas-add">+</div>
            </div>
          </div>

          <aside className="canvas-log">
            <div className="log-head">
              <strong>Execution log</strong>
              <span>Live</span>
            </div>
            <div className="log-list">
              {log.map((item) => (
                <div className="log-row" key={item.label}>
                  <span className="log-check"><Check size={11} /></span>
                  <span className="log-label">{item.label}</span>
                  <span className="log-time">{item.time}</span>
                </div>
              ))}
            </div>
            <div className="log-foot">Execution saved · just now</div>
          </aside>
        </div>
      </div>

      <div className="canvas-float canvas-float-a">
        <span className="float-dot" />
        <span><strong>Workflow running</strong> 5 steps completed</span>
      </div>
      <div className="canvas-float canvas-float-b">
        <span className="float-icon"><Check size={14} /></span>
        <span><strong>Deleted 2h of manual work</strong> this week</span>
      </div>
    </div>
  )
}
