/**
 * Bespoke process marks — custom glyphs drawn on a 32px grid.
 * Four distinct stages: Discuss → Plan → Build → Launch.
 * They inherit the tile colour and use a per-stage accent for the focal detail.
 */

const marks = {
  discuss: (
    <>
      <path
        d="M5 7.5A3.5 3.5 0 0 1 8.5 4H18a3.5 3.5 0 0 1 3.5 3.5v3A3.5 3.5 0 0 1 18 14h-1.2"
        opacity="0.5"
      />
      <path d="M10.5 11H21a3.5 3.5 0 0 1 3.5 3.5v5A3.5 3.5 0 0 1 21 23h-.6l-3.4 2.6V23h-6.5A3.5 3.5 0 0 1 7 19.5v-5A3.5 3.5 0 0 1 10.5 11z" />
      <circle cx="12.5" cy="17" r="1" className="mark-accent-fill" />
      <circle cx="16" cy="17" r="1" className="mark-accent-fill" />
      <circle cx="19.5" cy="17" r="1" className="mark-accent-fill" />
      <path
        className="mark-accent"
        d="M25.5 5.5l.7 1.7 1.7.7-1.7.7-.7 1.7-.7-1.7-1.7-.7 1.7-.7z"
      />
    </>
  ),
  plan: (
    <>
      <circle cx="16" cy="16" r="11" />
      <path d="M21.6 10.4l-3.1 7.2-7.2 3.1 3.1-7.2z" />
      <circle cx="16" cy="16" r="1.4" className="mark-accent-fill" />
      <path d="M8.2 8.2l1.6 1.6M23.8 8.2l-1.6 1.6" opacity="0.5" />
    </>
  ),
  build: (
    <>
      <path d="M16 4.5l10 5.4-10 5.4L6 9.9z" />
      <path d="M6 15.6l10 5.4 10-5.4" opacity="0.7" />
      <path d="M6 21.3l10 5.4 10-5.4" opacity="0.42" />
      <path
        className="mark-accent"
        d="M24 4l.7 1.8 1.8.7-1.8.7L24 9l-.7-1.8-1.8-.7 1.8-.7z"
      />
    </>
  ),
  launch: (
    <>
      <path d="M16 3.5c3.8 2.1 6 6.1 6 10.7 0 2.1-.4 4.1-1.3 5.9H11.3A14.3 14.3 0 0 1 10 14.2C10 9.6 12.2 5.6 16 3.5z" />
      <circle cx="16" cy="12" r="2.1" className="mark-accent" />
      <path d="M11.3 20.1L7.5 24v-5.6M20.7 20.1L24.5 24v-5.6" />
      <path d="M13.8 24.5h4.4" opacity="0.5" />
    </>
  ),
}

export default function ProcessMark({ type, size = 26 }) {
  return (
    <svg
      className="process-mark"
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {marks[type] ?? marks.discuss}
    </svg>
  )
}
