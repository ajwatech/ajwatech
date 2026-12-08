import { stats } from '../data/siteData.js'
import { useCountUp } from '../hooks/useCountUp.js'

function Stat({ value, suffix, label, icon: Icon }) {
  const { ref, value: n } = useCountUp(value)
  return (
    <div className="stat" data-reveal>
      <span className="stat-icon"><Icon size={20} /></span>
      <div className="stat-copy">
        <strong ref={ref}>{n.toLocaleString()}{suffix}</strong>
        <span>{label}</span>
      </div>
    </div>
  )
}

export default function Stats() {
  return (
    <section className="stats-band" aria-label="Company at a glance">
      <div className="stats-container">
        {stats.map((s) => <Stat key={s.label} {...s} />)}
      </div>
    </section>
  )
}
