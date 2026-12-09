/**
 * Bespoke capability marks — custom logo-style glyphs drawn on a 32px grid.
 * They inherit the tile colour and use an emerald accent for the focal detail.
 */

const marks = {
  web: (
    <>
      <rect x="4.5" y="5.5" width="23" height="21" rx="5" />
      <path d="M4.5 11.5h23" />
      <circle cx="8.5" cy="8.5" r="1" className="mark-accent-fill" />
      <path d="M9.5 16.5h6.5M9.5 20.5h10" opacity="0.55" />
      <path
        className="mark-accent"
        d="M22.6 15.2l1.15 2.55 2.55 1.15-2.55 1.15-1.15 2.55-1.15-2.55-2.55-1.15 2.55-1.15z"
      />
    </>
  ),
  crm: (
    <>
      <circle cx="16" cy="6.8" r="3" />
      <circle cx="6.8" cy="23.2" r="3" />
      <circle cx="25.2" cy="23.2" r="3" />
      <path d="M14.6 9.4 8.2 20.6M17.4 9.4l6.4 11.2M9.8 23.2h12.4" />
      <circle cx="16" cy="16.4" r="1.5" className="mark-accent-fill" />
    </>
  ),
  android: (
    <>
      <rect x="9.5" y="4" width="13" height="24" rx="4" />
      <path d="M13.8 7.6h4.4" />
      <path d="M14.5 24.4h3" opacity="0.5" />
      <ellipse
        cx="16"
        cy="15.5"
        rx="13.2"
        ry="5.4"
        transform="rotate(-24 16 15.5)"
        className="mark-accent"
        opacity="0.9"
      />
    </>
  ),
  automation: (
    <>
      <path d="M16 16c-2.3-3.2-4.7-5-7.4-5a5.2 5.2 0 0 0 0 10.4c2.7 0 5.1-1.8 7.4-5s4.7-5 7.4-5a5.2 5.2 0 0 1 0 10.4c-2.7 0-5.1-1.8-7.4-5z" />
      <path
        className="mark-accent"
        d="M23.2 7.6l.9 1.9 1.9.9-1.9.9-.9 1.9-.9-1.9-1.9-.9 1.9-.9z"
      />
    </>
  ),
}

export default function CapabilityMark({ type, size = 22 }) {
  return (
    <svg
      className="cap-mark"
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {marks[type] ?? marks.automation}
    </svg>
  )
}
