/** Refined 2D line-art illustrations for each service row. */
export default function ServiceArt({ type }) {
  if (type === 'web') {
    return (
      <svg viewBox="0 0 300 210" fill="none" role="img" aria-label="Responsive website across devices">
        <circle cx="150" cy="105" r="92" fill="#f0f8f3" />
        <circle cx="150" cy="105" r="68" fill="#e4f4ea" opacity="0.7" />
        <rect x="34" y="30" width="168" height="116" rx="9" fill="#fff" stroke="#1f4d38" strokeWidth="2.4" />
        <path d="M34 54H202" stroke="#1f4d38" strokeWidth="2" />
        <circle cx="48" cy="42" r="3" fill="#7ecfa4" /><circle cx="58" cy="42" r="3" fill="#cbded2" /><circle cx="68" cy="42" r="3" fill="#cbded2" />
        <rect x="54" y="68" width="84" height="9" rx="3" fill="#2fa86a" />
        <rect x="54" y="86" width="126" height="4" rx="2" fill="#cbded2" />
        <rect x="54" y="97" width="104" height="4" rx="2" fill="#cbded2" />
        <rect x="54" y="108" width="116" height="4" rx="2" fill="#cbded2" />
        <rect x="54" y="123" width="44" height="12" rx="6" fill="#e4f4ea" />
        <path d="M106 146V166H130V146" stroke="#1f4d38" strokeWidth="2.4" />
        <path d="M86 166H150" stroke="#1f4d38" strokeWidth="2.4" strokeLinecap="round" />
        <rect x="176" y="70" width="62" height="104" rx="8" fill="#fff" stroke="#1f4d38" strokeWidth="2.4" />
        <line x1="196" y1="78" x2="218" y2="78" stroke="#1f4d38" strokeWidth="2.4" strokeLinecap="round" />
        <rect x="186" y="92" width="42" height="26" rx="4" fill="#e4f4ea" />
        <rect x="186" y="126" width="42" height="4" rx="2" fill="#cbded2" />
        <rect x="186" y="136" width="28" height="4" rx="2" fill="#cbded2" />
        <circle cx="207" cy="162" r="4" stroke="#2fa86a" strokeWidth="2" />
      </svg>
    )
  }

  if (type === 'crm') {
    return (
      <svg viewBox="0 0 300 210" fill="none" role="img" aria-label="CRM pipeline with customer contacts">
        <circle cx="150" cy="105" r="92" fill="#f0f8f3" />
        <circle cx="150" cy="105" r="68" fill="#e4f4ea" opacity="0.7" />
        <rect x="40" y="38" width="220" height="134" rx="12" fill="#fff" stroke="#1f4d38" strokeWidth="2.4" />
        <path d="M40 66H260" stroke="#1f4d38" strokeWidth="2" />
        <circle cx="56" cy="52" r="3" fill="#7ecfa4" /><circle cx="66" cy="52" r="3" fill="#cbded2" /><circle cx="76" cy="52" r="3" fill="#cbded2" />
        <rect x="150" y="46" width="98" height="14" rx="7" fill="#e4f4ea" />
        {[0, 1, 2].map((col) => (
          <g key={col}>
            <rect x={56 + col * 68} y="80" width="52" height="76" rx="7" fill="#f4f9f6" stroke="#dfeae3" strokeWidth="1.4" />
            <rect x={62 + col * 68} y="86" width="40" height="6" rx="3" fill={col === 0 ? '#2fa86a' : col === 1 ? '#7ecfa4' : '#cbded2'} />
            <rect x={62 + col * 68} y="98" width="40" height="14" rx="4" fill="#fff" stroke="#dfeae3" strokeWidth="1.2" />
            <rect x={62 + col * 68} y="116" width="40" height="14" rx="4" fill="#fff" stroke="#dfeae3" strokeWidth="1.2" />
            {col !== 2 && <rect x={62 + col * 68} y="134" width="40" height="14" rx="4" fill="#e4f4ea" />}
          </g>
        ))}
        <circle cx="243" cy="52" r="8" fill="#2fa86a" />
        <path d="M239 52H247M243 48V56" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    )
  }

  if (type === 'android') {
    return (
      <svg viewBox="0 0 300 210" fill="none" role="img" aria-label="Android mobile application">
        <circle cx="150" cy="105" r="92" fill="#f0f8f3" />
        <circle cx="150" cy="105" r="68" fill="#e4f4ea" opacity="0.7" />
        <rect x="96" y="26" width="108" height="158" rx="16" fill="#fff" stroke="#1f4d38" strokeWidth="2.4" />
        <rect x="108" y="42" width="84" height="126" rx="8" fill="#f4f9f6" stroke="#dfeae3" strokeWidth="1.4" />
        <line x1="132" y1="34" x2="168" y2="34" stroke="#1f4d38" strokeWidth="2.4" strokeLinecap="round" />
        <rect x="118" y="52" width="40" height="8" rx="4" fill="#2fa86a" />
        <rect x="118" y="66" width="64" height="4" rx="2" fill="#cbded2" />
        <rect x="118" y="76" width="52" height="4" rx="2" fill="#cbded2" />
        <rect x="118" y="90" width="64" height="34" rx="6" fill="#e4f4ea" />
        <path d="M132 107L141 116L152 100L166 112" stroke="#2fa86a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="118" y="132" width="30" height="26" rx="5" fill="#fff" stroke="#dfeae3" strokeWidth="1.2" />
        <rect x="152" y="132" width="30" height="26" rx="5" fill="#fff" stroke="#dfeae3" strokeWidth="1.2" />
        <circle cx="150" cy="172" r="4" stroke="#2fa86a" strokeWidth="2" />
        <circle cx="70" cy="80" r="16" fill="#fff" stroke="#2fa86a" strokeWidth="2" />
        <path d="M64 84V76L70 72L76 76V84" stroke="#2fa86a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="230" cy="128" r="16" fill="#fff" stroke="#2fa86a" strokeWidth="2" />
        <path d="M230 120V128L236 132" stroke="#2fa86a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M86 80H96" stroke="#2fa86a" strokeWidth="2" strokeDasharray="3 3" />
        <path d="M204 128H214" stroke="#2fa86a" strokeWidth="2" strokeDasharray="3 3" />
      </svg>
    )
  }

  if (type === 'automation') {
    return (
      <svg viewBox="0 0 300 210" fill="none" role="img" aria-label="Automation robot connected to workflows">
        <circle cx="150" cy="105" r="92" fill="#f0f8f3" />
        <circle cx="150" cy="105" r="68" fill="#e4f4ea" opacity="0.7" />
        <rect x="98" y="58" width="104" height="82" rx="14" fill="#fff" stroke="#1f4d38" strokeWidth="2.4" />
        <line x1="150" y1="36" x2="150" y2="58" stroke="#1f4d38" strokeWidth="2.4" />
        <circle cx="150" cy="30" r="6" fill="#2fa86a" />
        <rect x="86" cy="82" width="12" height="28" rx="4" fill="#fff" stroke="#1f4d38" strokeWidth="2" />
        <rect x="202" cy="82" width="12" height="28" rx="4" fill="#fff" stroke="#1f4d38" strokeWidth="2" />
        <circle cx="126" cy="90" r="10" fill="#fff" stroke="#1f4d38" strokeWidth="2" />
        <circle cx="126" cy="90" r="4.5" fill="#2fa86a" />
        <circle cx="174" cy="90" r="10" fill="#fff" stroke="#1f4d38" strokeWidth="2" />
        <circle cx="174" cy="90" r="4.5" fill="#2fa86a" />
        <rect x="130" y="114" width="40" height="9" rx="4.5" stroke="#1f4d38" strokeWidth="2" />
        <circle cx="52" cy="96" r="16" stroke="#2fa86a" strokeWidth="2.2" strokeDasharray="4 4" />
        <circle cx="248" cy="96" r="16" stroke="#2fa86a" strokeWidth="2.2" strokeDasharray="4 4" />
        <path d="M68 96H86" stroke="#1f4d38" strokeWidth="2" strokeDasharray="3 4" />
        <path d="M214 96H232" stroke="#1f4d38" strokeWidth="2" strokeDasharray="3 4" />
        <circle cx="150" cy="170" r="4" fill="#2fa86a" />
        <path d="M150 140V166" stroke="#2fa86a" strokeWidth="2" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 300 210" fill="none" role="img" aria-label="Secure cloud infrastructure">
      <circle cx="150" cy="105" r="92" fill="#f0f8f3" />
      <circle cx="150" cy="105" r="68" fill="#e4f4ea" opacity="0.7" />
      {[46, 88, 130].map((y, i) => (
        <g key={y}>
          <rect x="72" y={y} width="156" height="34" rx="6" fill="#fff" stroke="#1f4d38" strokeWidth="2.4" />
          <circle cx="88" cy={y + 17} r="3.5" fill={i === 1 ? '#7ecfa4' : '#2fa86a'} />
          <circle cx="100" cy={y + 17} r="3.5" fill="#cbded2" />
          <line x1="124" y1={y + 17} x2="206" y2={y + 17} stroke="#cbded2" strokeWidth="2" strokeLinecap="round" />
        </g>
      ))}
      <path d="M150 164V182" stroke="#2fa86a" strokeWidth="2.4" />
      <circle cx="150" cy="188" r="5" stroke="#2fa86a" strokeWidth="2.4" />
      <path d="M132 182H168" stroke="#2fa86a" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}
