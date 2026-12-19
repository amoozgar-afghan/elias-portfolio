// ─────────────────────────────────────────────────────────────
// All site content lives here. Edit this file, not the components.
// Lines marked TODO need your real values before you publish.
// ─────────────────────────────────────────────────────────────

export type Link = { label: string; url: string }

export type Offer = {
  title: string
  price: string
  summary: string
  points: string[]
}

export type Project = {
  title: string
  tag: string
  description: string
  stack: string[]
  /** Path under /public, e.g. 'projects/rahatzar.png'. Leave empty for a styled placeholder. */
  image?: string
  /** Live link. Leave empty if the project is internal or not live yet. */
  url?: string
  status?: string
}

export type Step = { title: string; text: string }

export const profile = {
  name: 'Elias',
  role: 'Full-stack developer',
  location: 'Kabul, Afghanistan · works remotely',
  headline: 'Laravel business systems, built and fixed.',
  intro:
    'I build admin dashboards, HR and inventory modules, and web apps for small teams, and I finish or fix apps started with AI coding tools. Four years of building real systems with Laravel, Vue.js, React and MySQL.',
  /** Put your photo in public/ (e.g. public/photo.jpg) and set 'photo.jpg'. Empty = initials. */
  photo: '',
  stack: ['Laravel', 'PHP', 'Vue.js', 'React', 'TypeScript', 'MySQL', 'PostgreSQL', 'Flutter', 'Docker'],
}

export const offers: Offer[] = [
  {
    title: 'Fix',
    price: 'from $25',
    summary: 'One bug, error or slow page in a Laravel or PHP app.',
    points: ['Found and fixed', 'Tested before delivery', 'Short note on what was wrong'],
  },
  {
    title: 'Module',
    price: 'from $80',
    summary: 'An admin dashboard, report or business module added to your app.',
    points: ['Inventory, HR, requests and approvals', 'Roles, search, filters, exports', 'Works on mobile'],
  },
  {
    title: 'AI-built app, finished',
    price: 'from $40',
    summary: 'An app started with Claude Code, Cursor or similar, fixed and completed.',
    points: ['Broken features repaired', 'Login, database, forms finished', 'Code cleaned up and deployed'],
  },
]

export const projects: Project[] = [
  {
    title: 'Trilingual online store',
    tag: 'E-commerce',
    description:
      'Online shop serving customers in English, Persian and Pashto, with right-to-left layout and product search that works in all three languages.',
    stack: ['Laravel', 'Meilisearch', 'MySQL', 'RTL'],
    url: 'https://rahatzar.com',
    image: '', // TODO: e.g. 'projects/rahatzar.png'
  },
  {
    title: 'Hareer Media website',
    tag: 'Client website',
    description: 'Company website built and delivered for a media client. TODO: add one line on what you built and the result.',
    stack: ['Laravel', 'MySQL'], // TODO: confirm stack
    url: 'https://hareermedia.com',
    image: '',
  },
  {
    title: 'HR and inventory modules',
    tag: 'Business system',
    description:
      'HR and inventory modules for an NGO: staff records, leave approvals, stock in and out by location, reports and user roles. Built as the in-house developer.',
    stack: ['Laravel', 'Vue.js', 'MySQL'],
    status: 'Screens show demo data only',
    image: '',
  },
  {
    title: 'Online recruitment system',
    tag: 'Business system',
    description:
      'Vacancy posting, online applications, applicant list with filters, shortlisting and export. Designed and built end to end.',
    stack: ['Laravel', 'Vue.js', 'MySQL'],
    status: 'Ready for launch',
    image: '',
  },
]

export const steps: Step[] = [
  { title: 'You explain', text: 'Tell me what your team does today and what should change.' },
  { title: 'I plan', text: 'You get a short plan with screens, a fixed price and a date.' },
  { title: 'I build', text: 'I build in small steps and show progress as I go.' },
  { title: 'You receive', text: 'Tested code, a setup guide and 7 days of free bug fixes.' },
]

export const links: Link[] = [
  { label: 'Upwork', url: 'https://www.upwork.com/freelancers/TODO' }, // TODO
  { label: 'Fiverr', url: 'https://www.fiverr.com/TODO' }, // TODO
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/TODO' }, // TODO
  { label: 'GitHub', url: 'https://github.com/TODO' }, // TODO
]
