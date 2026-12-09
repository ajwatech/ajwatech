import { useCountUp } from '../hooks/useCountUp.js'
import { Zap, TrendingUp, Shield, Sparkles } from './Icons.jsx'

function Kpi({ value, suffix = '', label, tone }) {
  const { ref, value: n } = useCountUp(value)
  return (
    <div className={`cc-kpi tone-${tone}`}>
      <span className="cc-kpi-value" ref={ref}>{n.toLocaleString()}{suffix}</span>
      <span className="cc-kpi-label">{label}</span>
    </div>
  )
}

const pipeline = ['Form', 'CRM', 'Notify', 'Sync', 'Report']

/** Animated "live" dashboard shown in the hero. */
export default function ControlCenter() {
  return (
    <div className="control-center" aria-hidden="true">
      <div className="cc-aurora" />

      <div className="cc-card">
        <div className="cc-top">
          <span className="cc-dots"><i /><i /><i /></span>
          <span className="cc-title">AjwaTech Console</span>
          <span className="cc-live"><i /> Live</span>
        </div>

        <div className="cc-kpis">
          <Kpi value={62} suffix="%" label="Growth" tone="green" />
          <Kpi value={1240} label="Leads / mo" tone="blue" />
          <Kpi value={15} suffix="h" label="Saved / wk" tone="violet" />
          <Kpi value={99} suffix="%" label="Uptime" tone="amber" />
        </div>

        <div className="cc-chart">
          <div className="cc-chart-head">
            <span>Performance</span>
            <span className="cc-chip-up"><TrendingUp size={12} /> +18%</span>
          </div>
          <svg viewBox="0 0 320 90" preserveAspectRatio="none" className="cc-line">
            <defs>
              <linearGradient id="ccFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--green)" stopOpacity="0.30" />
                <stop offset="100%" stopColor="var(--green)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path className="cc-area" d="M0 70 C40 72 55 40 90 44 C125 48 140 20 180 26 C220 32 240 14 280 16 C300 17 312 12 320 10 L320 90 L0 90 Z" fill="url(#ccFill)" />
            <path className="cc-stroke" d="M0 70 C40 72 55 40 90 44 C125 48 140 20 180 26 C220 32 240 14 280 16 C300 17 312 12 320 10" fill="none" stroke="var(--green)" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </div>

        <div className="cc-pipeline">
          <div className="cc-chart-head"><span>Automation pipeline</span><Zap size={13} /></div>
          <div className="cc-pipe-row">
            {pipeline.map((step, i) => (
              <div className="cc-node" key={step}>
                <span className="cc-node-dot">{step}</span>
                {i < pipeline.length - 1 && <span className="cc-node-link" style={{ animationDelay: `${i * 0.35}s` }} />}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="cc-float cc-float-1">
        <span className="cc-float-icon"><Sparkles size={16} /></span>
        <span><strong>Automation ran</strong> 312 tasks today</span>
      </div>
      <div className="cc-float cc-float-2">
        <span className="cc-float-icon blue"><Shield size={16} /></span>
        <span><strong>Secure</strong> monitored 24/7</span>
      </div>
    </div>
  )
}
