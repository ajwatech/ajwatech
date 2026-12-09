import {
  Chart, Users, Zap, Layers, Globe, Shield, Check, TrendingUp, Smartphone,
} from './Icons.jsx'

const navItems = [
  { label: 'Overview', icon: Chart, active: true },
  { label: 'Leads', icon: Users },
  { label: 'Automations', icon: Zap },
  { label: 'Projects', icon: Layers },
]

const pipeline = [
  { name: 'Bloom Studio', value: '$12,400', state: 'Won', tone: 'won' },
  { name: 'Nexa Supply', value: '$8,120', state: 'Proposal', tone: 'warm' },
  { name: 'Northlane', value: '$21,900', state: 'Won', tone: 'won' },
  { name: 'Cedar Health', value: '$6,450', state: 'New', tone: 'new' },
]

export default function HeroShowcase() {
  return (
    <div className="showcase" aria-hidden="true">
      <div className="showcase-aura" />

      <div className="showcase-window">
        <div className="window-bar">
          <span className="window-dots"><i /><i /><i /></span>
          <span className="window-url"><Shield size={11} /> app.ajwatech.com</span>
          <span className="window-user">AT</span>
        </div>

        <div className="window-app">
          <aside className="app-side">
            <span className="app-logo">A</span>
            <div className="app-nav">
              {navItems.map(({ label, icon: Icon, active }) => (
                <span key={label} className={`app-nav-item${active ? ' active' : ''}`}>
                  <Icon size={15} /><span>{label}</span>
                </span>
              ))}
            </div>
            <div className="app-side-foot">
              <span className="app-nav-item"><Globe size={15} /><span>Website</span></span>
              <span className="app-nav-item"><Smartphone size={15} /><span>Mobile</span></span>
            </div>
          </aside>

          <div className="app-main">
            <div className="app-top">
              <div>
                <span className="app-kicker">Overview</span>
                <h3>Good morning, Ajwa.</h3>
              </div>
              <span className="app-chip"><i /> Live data</span>
            </div>

            <div className="app-kpis">
              <div className="app-kpi">
                <span>Revenue</span>
                <strong>$128.4k</strong>
                <em className="up"><TrendingUp size={11} /> 18.2%</em>
              </div>
              <div className="app-kpi">
                <span>New leads</span>
                <strong>1,284</strong>
                <em className="up"><TrendingUp size={11} /> 24.6%</em>
              </div>
              <div className="app-kpi">
                <span>Automations</span>
                <strong>312</strong>
                <em className="up"><Check size={11} /> running</em>
              </div>
            </div>

            <div className="app-grid">
              <div className="app-chart">
                <div className="app-card-head"><span>Performance</span><em>Last 30 days</em></div>
                <svg viewBox="0 0 320 96" preserveAspectRatio="none" className="app-chart-svg">
                  <defs>
                    <linearGradient id="heroArea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#0f9a7e" stopOpacity="0.28" />
                      <stop offset="100%" stopColor="#0f9a7e" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d="M0 78 C34 76 48 60 78 62 C108 64 122 40 158 44 C194 48 212 24 250 28 C280 31 300 18 320 14 L320 96 L0 96 Z" fill="url(#heroArea)" />
                  <path d="M0 78 C34 76 48 60 78 62 C108 64 122 40 158 44 C194 48 212 24 250 28 C280 31 300 18 320 14" fill="none" stroke="#0f9a7e" strokeWidth="2.4" strokeLinecap="round" />
                  <circle cx="250" cy="28" r="3.5" fill="#0f9a7e" stroke="#fff" strokeWidth="2" />
                </svg>
                <div className="app-x"><span>Sep 1</span><span>Sep 10</span><span>Sep 20</span><span>Sep 30</span></div>
              </div>

              <div className="app-pipe">
                <div className="app-card-head"><span>Pipeline</span><em>14 deals</em></div>
                <div className="app-pipe-list">
                  {pipeline.map((d) => (
                    <div className="app-deal" key={d.name}>
                      <span className="app-deal-dot" />
                      <span className="app-deal-name">{d.name}</span>
                      <span className="app-deal-value">{d.value}</span>
                      <span className={`app-deal-state ${d.tone}`}>{d.state}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="float-card float-a">
        <span className="float-icon"><Zap size={15} /></span>
        <div><strong>312 tasks automated</strong><span>today, with zero errors</span></div>
      </div>
      <div className="float-card float-b">
        <span className="float-icon mint"><Check size={15} /></span>
        <div><strong>99.9% uptime</strong><span>monitored around the clock</span></div>
      </div>
    </div>
  )
}
