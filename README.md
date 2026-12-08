# AjwaTech — Premium React Website

A calm, premium single-page website for **AjwaTech** (websites, CRM, Android apps & software automation), built with React + Vite.

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (default: http://localhost:5173).

## Production build

```bash
npm run build      # outputs to dist/
npm run preview    # preview the production build
```

Deploy the `dist/` folder to any static host (Netlify, Vercel, Cloudflare Pages, etc.).

## Structure

```
src/
  App.jsx                 layout, theme, wizard/palette/toast state, section order
  components/             header, hero, sections, wizard, palette, icons
  data/siteData.js        all editable site copy (services, work, plans, FAQ…)
  hooks/useTheme.js       light/dark theme with persistence
  hooks/useReveal.js      scroll-reveal animations (incl. dynamically added nodes)
  hooks/useCountUp.js     animated statistics counters
  styles/index.css        design system + dark mode + responsive styles
public/assets/            logo and static assets
```

## Features

**Home page**
- Bold hero with a live "control center" dashboard (animated KPIs, chart, pipeline)
- Rotating headline words and a scrolling capability marquee

**World-class extras**
- Light / dark theme toggle (persisted, respects system preference)
- Command palette — press **Ctrl/Cmd + K** to jump anywhere or run actions
- Multi-step **project builder** wizard (services, budget, timeline, contact)
- Toast notifications, scroll progress bar and back-to-top

**Sections**
- Animated stats, process steps, services
- Interactive automation-pipeline visualizer
- Filterable case studies with detail modals
- Instant project estimator with live pricing
- Monthly care plans with annual/monthly billing toggle
- Testimonials, studio/about, FAQ accordion, tech bar, newsletter, footer

**Craft**
- Calm premium palette (soft whites, mint/sage greens, glassy cards)
- Scroll reveals, reduced-motion support, fully responsive, accessible controls

## Notes

- The original static site files (`style.css`, `main.js`, `server.js`, `test-2d.html`, `backups/`, `3d-space-rocket.glb`) are preserved but no longer used by the React app.
