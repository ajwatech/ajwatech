import { stats } from '../data/siteData.js'
import { useCountUp } from '../hooks/useCountUp.js'

function Stat({ value, suffix, label, icon: Icon }) {
  const { ref, value: n } = useCountUp(value)
  return (
    <div className="stat" data-reveal>
      <span className="stat-icon"><Icon size={19} /></span>
      <strong ref={ref}>{n.toLocaleString()}{suffix}</strong>
      <span className="stat-label">{label}</span>
    </div>
  )
}

export default function Stats() {
  return (
    <section className="stats-band" aria-label="Company at a glance">
      <div className="container stats-grid">
        {stats.map((s) => <Stat key={s.label} {...s} />)}
      </div>
    </section>
  )
}
