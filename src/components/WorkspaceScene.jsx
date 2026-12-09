import { Globe, Sliders, Cpu, Code } from './Icons.jsx'

/**
 * Calm 2D workspace illustration: a laptop showing an AjwaTech dashboard,
 * surrounded by floating service cards and small desk props.
 */
export default function WorkspaceScene() {
  return (
    <div className="workspace-scene" aria-hidden="true">
      <div className="scene-aura" />

      <svg className="scene-connectors" viewBox="0 0 640 440" fill="none">
        <path d="M 160 55 C 160 110, 200 130, 240 135" stroke="#a7c4b2" strokeDasharray="4 5" strokeWidth="1.4" />
        <path d="M 285 45 C 285 95, 295 125, 305 135" stroke="#3aa76d" strokeDasharray="4 5" strokeWidth="1.4" />
        <path d="M 430 55 C 430 100, 395 125, 360 135" stroke="#a68bd6" strokeDasharray="4 5" strokeWidth="1.4" />
        <path d="M 535 115 C 490 120, 440 135, 410 140" stroke="#e8ad7d" strokeDasharray="4 5" strokeWidth="1.4" />
      </svg>

      <div className="floating-badge badge-1">
        <span className="floating-icon icon-web"><Globe size={19} /></span>
        <span className="floating-label">Web Development</span>
      </div>
      <div className="floating-badge badge-2">
        <span className="floating-icon icon-tools"><Sliders size={19} /></span>
        <span className="floating-label">Business Tools</span>
      </div>
      <div className="floating-badge badge-3">
        <span className="floating-icon icon-ai"><Cpu size={19} /></span>
        <span className="floating-label">Software Automation</span>
      </div>
      <div className="floating-badge badge-4">
        <span className="floating-icon icon-software"><Code size={19} /></span>
        <span className="floating-label">Custom Software</span>
      </div>

      <div className="desk-shadow" />

      {/* Plant */}
      <svg className="desk-prop prop-plant" viewBox="0 0 110 190" fill="none">
        <path d="M25 125 L32 180 C33 184 36 187 40 187 L70 187 C74 187 77 184 78 180 L85 125 Z" fill="#fff" stroke="#dfeae3" strokeWidth="1.5" />
        <path d="M22 122 H88 C90 122 91 123 91 125 V128 C91 130 90 131 88 131 H22 C20 131 19 130 19 128 V125 C19 123 20 122 22 122 Z" fill="#fff" stroke="#dfeae3" strokeWidth="1.5" />
        <ellipse cx="55" cy="126" rx="30" ry="4" fill="#334155" />
        <path d="M55 125 Q55 80 55 40" stroke="#15803d" strokeWidth="3" strokeLinecap="round" />
        <path d="M55 95 Q40 85 28 80" stroke="#15803d" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M55 80 Q72 70 82 62" stroke="#15803d" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M55 60 Q38 48 30 35" stroke="#15803d" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M55 50 Q70 38 78 25" stroke="#15803d" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M55 40 C45 25 45 10 55 2 C65 10 65 25 55 40 Z" fill="#34c77b" stroke="#1f9d57" strokeWidth="1.2" />
        <path d="M28 80 C12 75 8 60 16 52 C26 56 32 68 28 80 Z" fill="#1faa60" stroke="#15803d" strokeWidth="1.2" />
        <path d="M30 35 C15 30 12 15 22 8 C32 12 36 24 30 35 Z" fill="#5fd695" stroke="#22a45c" strokeWidth="1.2" />
        <path d="M82 62 C98 56 102 42 94 34 C84 38 78 50 82 62 Z" fill="#1faa60" stroke="#15803d" strokeWidth="1.2" />
        <path d="M78 25 C92 20 95 6 86 0 C76 4 72 16 78 25 Z" fill="#5fd695" stroke="#22a45c" strokeWidth="1.2" />
        <path d="M42 105 C25 100 20 90 26 82 C35 85 42 95 42 105 Z" fill="#15803d" />
        <path d="M68 105 C85 100 90 90 84 82 C75 85 68 95 68 105 Z" fill="#15803d" />
      </svg>

      {/* Coffee mug */}
      <svg className="desk-prop prop-mug" viewBox="0 0 75 75" fill="none">
        <rect x="12" y="22" width="40" height="46" rx="6" fill="#fff" stroke="#dfeae3" strokeWidth="1.5" />
        <path d="M52 28 C64 28 66 52 52 54" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
        <path d="M52 28 C64 28 66 52 52 54" stroke="#c9d8cf" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <ellipse cx="32" cy="22" rx="20" ry="4" fill="#f4f9f6" stroke="#dfeae3" strokeWidth="1.5" />
        <ellipse cx="32" cy="23" rx="17" ry="2.5" fill="#6b4423" />
        <text x="32" y="47" fontFamily="'Outfit', sans-serif" fontSize="8.5" fontWeight="800" textAnchor="middle" fill="#10231c">Ajwa<tspan fill="#2fa86a">Tech</tspan></text>
        <path d="M26 14 Q28 8 26 2" stroke="#b8ccc0" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
        <path d="M36 12 Q38 6 36 0" stroke="#b8ccc0" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
      </svg>

      {/* Phone */}
      <svg className="desk-prop prop-phone" viewBox="0 0 95 40" fill="none">
        <rect x="5" y="12" width="75" height="22" rx="4" fill="rgba(16,35,28,0.07)" />
        <rect x="6" y="8" width="74" height="22" rx="4" fill="#10202e" stroke="#2b3d4f" strokeWidth="1" />
        <rect x="9" y="10" width="68" height="18" rx="2" fill="#17293a" />
        <line x1="12" y1="12" x2="35" y2="26" stroke="rgba(255,255,255,0.07)" strokeWidth="3" />
      </svg>

      {/* Laptop */}
      <div className="laptop">
        <div className="laptop-lid">
          <div className="laptop-camera" />
          <div className="laptop-screen">
            <div className="screen-sidebar">
              <div className="screen-brand">Ajwa<span>Tech</span></div>
              {['Dashboard', 'Projects', 'Analytics', 'Automation', 'Settings'].map((item, i) => (
                <div key={item} className={`sidebar-item${i === 0 ? ' active' : ''}`}>
                  <span className="sidebar-dot" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <div className="screen-content">
              <div className="screen-top">
                <span className="screen-heading">Dashboard</span>
                <span className="screen-dots"><i /><i /></span>
              </div>
              <div className="screen-stats">
                <div className="mini-card"><small>Total Projects</small><strong>24</strong></div>
                <div className="mini-card"><small>Automations</small><strong>12</strong></div>
                <div className="mini-card"><small>Clients</small><strong>48</strong></div>
                <div className="mini-card"><small>Growth</small><strong className="up">+62%</strong></div>
              </div>
              <div className="screen-charts">
                <div className="chart-box">
                  <span className="chart-title">Performance</span>
                  <svg viewBox="0 0 120 45" fill="none">
                    <defs>
                      <linearGradient id="sceneChartGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#3aa76d" stopOpacity="0.28" />
                        <stop offset="100%" stopColor="#3aa76d" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path d="M 0 35 Q 20 40 40 26 T 80 18 T 120 8 L 120 45 L 0 45 Z" fill="url(#sceneChartGrad)" />
                    <path d="M 0 35 Q 20 40 40 26 T 80 18 T 120 8" stroke="#2fa86a" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>
                <div className="chart-box">
                  <span className="chart-title">Operations</span>
                  <div className="bar-row">
                    <i style={{ height: '38%' }} /><i style={{ height: '62%' }} />
                    <i className="accent" style={{ height: '88%' }} /><i style={{ height: '54%' }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="laptop-base"><div className="laptop-notch" /></div>
      </div>

      {/* Pen cup */}
      <svg className="desk-prop prop-pencup" viewBox="0 0 50 85" fill="none">
        <line x1="20" y1="40" x2="14" y2="6" stroke="#2fa86a" strokeWidth="4" strokeLinecap="round" />
        <line x1="28" y1="40" x2="30" y2="10" stroke="#10202e" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="34" y1="40" x2="40" y2="14" stroke="#9fb3a8" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="10" y="35" width="32" height="46" rx="4" fill="#fff" stroke="#dfeae3" strokeWidth="1.5" />
        <path d="M10 42 H42" stroke="#eef4f0" strokeWidth="1" />
      </svg>

      {/* Books */}
      <svg className="desk-prop prop-books" viewBox="0 0 135 50" fill="none">
        <rect x="10" y="26" width="118" height="18" rx="2" fill="#10231c" />
        <rect x="22" y="29" width="103" height="12" fill="#fff" />
        <line x1="24" y1="33" x2="123" y2="33" stroke="#eef4f0" strokeWidth="1" />
        <line x1="24" y1="37" x2="123" y2="37" stroke="#eef4f0" strokeWidth="1" />
        <rect x="18" y="10" width="102" height="16" rx="2" fill="#fff" stroke="#dfeae3" strokeWidth="1.2" />
        <rect x="28" y="13" width="90" height="10" fill="#f4f9f6" />
        <path d="M105 10 V22 L109 19 L113 22 V10 Z" fill="#2fa86a" />
      </svg>
    </div>
  )
}
