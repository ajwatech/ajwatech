import {
  Globe, Sliders, Cpu, Message, Bulb, Hammer, Rocket, Users, Clock,
  Database, Bell, Wallet, Layers, Zap, Shield, Smartphone,
} from '../components/Icons.jsx'

export const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
]

export const heroWords = ['Websites', 'CRM Systems', 'Android Apps', 'Automations', 'Web Apps']

export const clients = [
  'Mahindra Tech India',
  'Malemine Bahrain',
  'Pod Shipment Tracks Saudi Arabia',
]

export const processSteps = [
  { number: '01', title: 'Discuss', desc: 'Share your requirements', icon: Message, tone: 'blue' },
  { number: '02', title: 'Plan', desc: 'We design the best solution', icon: Bulb, tone: 'green' },
  { number: '03', title: 'Build', desc: 'We develop & test', icon: Hammer, tone: 'purple' },
  { number: '04', title: 'Launch', desc: 'Get your solution and grow', icon: Rocket, tone: 'orange' },
]

export const services = [
  {
    id: 'web',
    tag: 'Websites & Web Apps',
    title: 'Website & Web App Development',
    desc: 'From high-converting startup landing pages to scalable full-stack platforms. We create lightning-fast, mobile-friendly websites that turn visitors into customers.',
    icon: Globe,
    art: 'web',
    modalValue: 'Website',
  },
  {
    id: 'crm',
    tag: 'CRM Systems',
    title: 'CRM Development & Integration',
    desc: 'Custom CRM platforms built around how your team actually sells. Track leads, automate follow-ups and keep every customer conversation in one clean, connected place.',
    icon: Users,
    art: 'crm',
    modalValue: 'CRM',
  },
  {
    id: 'android',
    tag: 'Mobile Applications',
    title: 'Android App Development',
    desc: 'Native Android apps for your customers or your team — from booking and ordering apps to internal tools, with secure sign-in, offline support and push notifications.',
    icon: Smartphone,
    art: 'android',
    modalValue: 'Android App',
  },
  {
    id: 'automation',
    tag: 'Smart Workflows',
    title: 'Business Process Automation',
    desc: 'Connect your website, CRM, forms, Gmail, WhatsApp and databases. Eliminate manual data entry and let reliable workflows handle the repetitive work 24/7 — without errors.',
    icon: Sliders,
    art: 'automation',
    modalValue: 'Automation',
    anchor: 'service-automation',
  },
]

export const stats = [
  { value: 50, suffix: '+', label: 'Projects delivered', icon: Globe },
  { value: 30, suffix: '+', label: 'Automations built', icon: Cpu },
  { value: 98, suffix: '%', label: 'Client satisfaction', icon: Users },
  { value: 24, suffix: 'h', label: 'Detailed quotes', icon: Clock },
]

/** Interactive automation pipeline shown in the Automations section. */
export const automationNodes = [
  { id: 'trigger', label: 'Form / Trigger', icon: Zap, tone: 'blue', desc: 'A new lead, order or message arrives from your website, app, WhatsApp or inbox.' },
  { id: 'validate', label: 'Validate & Enrich', icon: Shield, tone: 'teal', desc: 'Incoming data is checked, cleaned and completed with the details your team needs.' },
  { id: 'store', label: 'CRM / Database', icon: Database, tone: 'green', desc: 'Clean, structured records are stored in your CRM, Notion or database.' },
  { id: 'notify', label: 'Notify Team', icon: Bell, tone: 'orange', desc: 'The right person is alerted on Slack, email or WhatsApp — instantly.' },
  { id: 'sync', label: 'Sync Systems', icon: Layers, tone: 'violet', desc: 'Invoices, sheets and tools stay in perfect sync with zero manual entry.' },
  { id: 'report', label: 'Auto Reports', icon: Wallet, tone: 'amber', desc: 'Weekly performance reports are generated and delivered on autopilot.' },
]

export const workProjects = [
  {
    id: 'bloom',
    title: 'Bloom Studio',
    subtitle: 'Brand & conversion website',
    category: 'Website',
    year: '2025',
    summary: 'A calm, editorial marketing site that turned a design studio into a lead magnet.',
    tags: ['React', 'Design system', 'SEO'],
    metrics: [{ value: '+42%', label: 'Conversions' }, { value: '0.9s', label: 'Load time' }, { value: '2 wks', label: 'To launch' }],
    detail: 'We rebuilt Bloom Studio\'s presence from the ground up — a modular design system, animated storytelling sections and a fast, accessible front end that ranks and converts.',
  },
  {
    id: 'nexa',
    title: 'Nexa Supply',
    subtitle: 'Operations automation',
    category: 'Automation',
    year: '2025',
    summary: 'Order-to-invoice pipeline automated end to end across five tools.',
    tags: ['Make.com', 'Airtable', 'API sync'],
    metrics: [{ value: '15h', label: 'Saved / week' }, { value: '99.6%', label: 'Accuracy' }, { value: '24/7', label: 'Running' }],
    detail: 'Manual order entry was costing the team a full working day each week. We connected their storefront, spreadsheet, invoicing and messaging into one reliable, self-healing pipeline.',
  },
  {
    id: 'northlane',
    title: 'Northlane',
    subtitle: 'Sales & onboarding CRM',
    category: 'CRM',
    year: '2024',
    summary: 'A custom CRM that cut client onboarding from days to minutes.',
    tags: ['React', 'Node', 'Postgres'],
    metrics: [{ value: '3x', label: 'Faster onboarding' }, { value: '100%', label: 'Paperless' }, { value: '4.9/5', label: 'Client rating' }],
    detail: 'We built a tailored CRM with pipeline tracking, document e-signing and automated reminders — replacing a tangle of spreadsheets and email threads.',
  },
  {
    id: 'harbor',
    title: 'Harbor Finance',
    subtitle: 'Lead & deal management CRM',
    category: 'CRM',
    year: '2025',
    summary: 'One CRM replacing five tools, with automated follow-ups and live reporting.',
    tags: ['CRM', 'Integrations', 'Reporting'],
    metrics: [{ value: '+31%', label: 'Close rate' }, { value: '0', label: 'Missed follow-ups' }, { value: '5 tools', label: 'Replaced' }],
    detail: 'We designed a CRM around their sales process — automated follow-up sequences, clear deal stages and live dashboards — so nothing ever slips through the cracks.',
  },
  {
    id: 'cedar',
    title: 'Cedar Health',
    subtitle: 'Patient booking app',
    category: 'Android',
    year: '2024',
    summary: 'An Android app for appointments, reminders and secure records.',
    tags: ['Android', 'Kotlin', 'Push notifications'],
    metrics: [{ value: '4.8★', label: 'Play rating' }, { value: '-52%', label: 'No-shows' }, { value: '12k+', label: 'Downloads' }],
    detail: 'A native Android app that lets patients book, reschedule and receive reminders — with secure access to their own records and zero paperwork.',
  },
  {
    id: 'verdant',
    title: 'Verdant Retail',
    subtitle: 'Commerce website',
    category: 'Website',
    year: '2024',
    summary: 'A fast storefront built for speed and repeat purchases.',
    tags: ['Headless', 'Payments', 'Analytics'],
    metrics: [{ value: '2.1x', label: 'Revenue' }, { value: '+58%', label: 'Repeat buyers' }, { value: '0.8s', label: 'Load time' }],
    detail: 'A rebuilt storefront with instant search, one-tap checkout and built-in analytics helped Verdant grow revenue while keeping the experience effortless.',
  },
]

export const workFilters = ['All', 'Website', 'CRM', 'Android', 'Automation']

export const plans = [
  {
    name: 'Essential',
    tagline: 'For small sites that need to stay healthy.',
    monthly: 149,
    annual: 119,
    highlight: false,
    features: ['Monthly content & plugin updates', 'Uptime & security monitoring', 'Email support (48h)', '2 small changes / month'],
    cta: 'Choose Essential',
  },
  {
    name: 'Professional',
    tagline: 'For growing businesses that rely on their stack.',
    monthly: 349,
    annual: 279,
    highlight: true,
    features: ['Everything in Essential', 'Priority support (12h)', 'Automation & CRM monitoring', '5 changes / month + monthly report', 'Performance & SEO tuning'],
    cta: 'Choose Professional',
  },
  {
    name: 'Enterprise',
    tagline: 'For teams that need a dedicated partner.',
    monthly: null,
    annual: null,
    highlight: false,
    features: ['Everything in Professional', 'Dedicated team & SLA', 'Security reviews & audits', 'Custom integrations & roadmap', 'Quarterly strategy sessions'],
    cta: 'Talk to us',
  },
]

export const faqs = [
  { q: 'How long does a typical project take?', a: 'Most websites launch in 1–3 weeks, CRMs in 3–5 weeks, Android apps in 4–8 weeks and automations in 5–10 working days. You get a precise timeline with your quote after a short discovery call.' },
  { q: 'Do you build CRM systems and Android apps?', a: 'Yes. We build custom CRM platforms that fit your sales process, and native Android apps — from customer booking and ordering apps to internal team tools.' },
  { q: 'Do you work with startups and small teams?', a: 'Absolutely — startups are our favourite. We scope a lean first version, ship it fast, then grow it with you as your business scales.' },
  { q: 'What exactly can you automate?', a: 'Lead capture, order processing, invoicing, reporting, customer follow-ups, CRM syncing, WhatsApp and email flows — if it is repetitive, we can almost certainly automate it.' },
  { q: 'Who owns the code and the accounts?', a: 'You do, always. Everything is built on your accounts and handed over with full ownership and documentation.' },
  { q: 'Do you offer ongoing support?', a: 'Yes. Our monthly care plans cover updates, monitoring, fixes and small changes so your product keeps performing long after launch.' },
  { q: 'How do we get started?', a: 'Use the project builder or send a brief and we will reply within 24 hours with a clear plan and a detailed quote.' },
]

export const testimonials = [
  { quote: 'AjwaTech turned our rough idea into a beautiful, fast website in under two weeks. The whole process felt calm and clear — exactly what we needed as a new startup.', name: 'Sarah Mitchell', role: 'Founder, Bloom Studio', initials: 'SM', tone: 'mint' },
  { quote: 'Their automation saved our team around 15 hours a week. Everything just works in the background now. Professional, responsive and genuinely a pleasure to work with.', name: 'David Okafor', role: 'Operations Lead, Nexa Supply', initials: 'DO', tone: 'blue' },
  { quote: 'The CRM they built fits our sales process perfectly, and the Android app our clients use daily has been flawless. Communication was excellent from start to finish.', name: 'Priya Raman', role: 'CEO, Northlane Consulting', initials: 'PR', tone: 'violet' },
]

export const technologies = [
  'HTML5 & CSS3', 'JavaScript & TypeScript', 'React & Next.js', 'Node.js',
  'Android & Kotlin', 'CRM & Integrations', 'Google Workspace', 'APIs & Integrations',
]

export const estimatorServices = [
  { label: 'Website', cost: 800, days: 7 },
  { label: 'CRM', cost: 2200, days: 16 },
  { label: 'Android App', cost: 2500, days: 18 },
  { label: 'Automation', cost: 1100, days: 10 },
  { label: 'Bundle', cost: 4200, days: 28 },
]

export const estimatorScales = [
  { label: 'Startup / MVP', factor: 1.0 },
  { label: 'Growing Business', factor: 1.4 },
]
