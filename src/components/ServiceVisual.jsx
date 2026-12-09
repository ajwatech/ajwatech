export default function ServiceVisual({ type }) {
  if (type === 'web') {
    return (
      <div className="sv sv-web">
        <div className="sv-browser">
          <div className="sv-bar"><span /></div>
          <div className="sv-page">
            <span className="sv-chip">Premium studio</span>
            <span className="sv-line w70 strong" />
            <span className="sv-line w52" />
            <span className="sv-line w64" />
            <span className="sv-cta" />
          </div>
        </div>
        <div className="sv-phone">
          <span className="sv-notch" />
          <span className="sv-line w60 strong" />
          <span className="sv-line w80" />
          <span className="sv-block" />
          <span className="sv-line w70" />
        </div>
        <span className="sv-chip-float">+42% conversions</span>
      </div>
    )
  }

  if (type === 'crm') {
    return (
      <div className="sv sv-crm">
        <div className="sv-kanban">
          {[0, 1, 2].map((col) => (
            <div className="sv-col" key={col}>
              <div className="sv-col-head">
                <span className="sv-line w60" />
              </div>
              {[0, 1, ...(col === 1 ? [2] : [])].map((row) => (
                <div className="sv-mini" key={row}>
                  <span className="sv-line w70" />
                  <span className="sv-line w40" />
                </div>
              ))}
            </div>
          ))}
        </div>
        <span className="sv-chip-float">3× faster onboarding</span>
      </div>
    )
  }

  if (type === 'android') {
    return (
      <div className="sv sv-android">
        <div className="sv-device">
          <span className="sv-notch" />
          <div className="sv-screen">
            <span className="sv-line w40 strong" />
            <span className="sv-line w64" />
            <div className="sv-app-row">
              <span className="sv-app-icon" />
              <div>
                <span className="sv-line w70" />
                <span className="sv-line w40" />
              </div>
            </div>
            <div className="sv-app-row">
              <span className="sv-app-icon alt" />
              <div>
                <span className="sv-line w60" />
                <span className="sv-line w34" />
              </div>
            </div>
            <span className="sv-app-button" />
          </div>
        </div>
        <div className="sv-notify">
          <div>
            <span className="sv-line w64 strong" />
            <span className="sv-line w44" />
          </div>
        </div>
        <span className="sv-chip-float">4.8★ on Play</span>
      </div>
    )
  }

  return (
    <div className="sv sv-flow">
      <div className="sv-flow-row">
        {['Form', 'CRM', 'Notify', 'Report'].map((label, i) => (
          <div className="sv-node-wrap" key={label}>
            <div className={`sv-node${i === 1 ? ' active' : ''}`}>
              <span className="sv-node-label">{label}</span>
            </div>
            {i < 3 && <span className="sv-link" />}
          </div>
        ))}
      </div>
      <div className="sv-flow-log">
        <span className="sv-line w60" />
        <span className="sv-log-state">Running</span>
      </div>
      <div className="sv-flow-log">
        <span className="sv-line w44" />
        <span className="sv-log-state alt">Done</span>
      </div>
      <span className="sv-chip-float">15h saved every week</span>
    </div>
  )
}
