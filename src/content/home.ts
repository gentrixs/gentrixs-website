/* All Home page copy in one place. Placeholder text is marked; replace it here (or load it from
   the backend later through src/lib/api.ts) without touching the components. */
import type { ContactInfo, Fact, NavItem, Product, Service, Step, Testimonial } from '../types/content'
import aiExperienceImg from '../assets/home/ai-experience.jpg'
import studiosWorkedWithImg from '../assets/home/studios-worked-with.jpg'

export const homeMeta = {
  title: 'Gentrixs · AI agents, micro SaaS and automation',
  description: 'Gentrixs builds AI agents, micro SaaS products and workflow automation for teams in India and worldwide.',
}

export const nav: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About us', href: '/about' },
  { label: 'Work', href: '/work' },
  { label: 'Services', href: '/services' },
  { label: 'Contact', href: '/contact' },
]

export const contact: ContactInfo = {
  email: 'hello@gentrixs.com',
  address: 'placeholder address',
  city: 'Coimbatore, Tamil Nadu',
  social: ['LinkedIn', 'X', 'YouTube', 'Instagram'],
}

export const hero = {
  lines: ['Agents built to', 'do real work.'],
  established: ['Est. 2026', 'India'],
  pitch: 'AI agents, micro SaaS products and automation, built for clarity, scale and results.',
}

export const about = {
  statement:
    "Gentrixs is an independent AI studio building agents and products that take real work off a team's desk, every single day.",
  motto: ['We build for the long run.', 'Useful first, clever second,', 'made to last.'],
  body: '18+ years of design and engineering sit behind every screen and every prompt. Placeholder copy, replace with your story.',
}

export const values = {
  top: ['Focused scope.', 'Measured delivery.'],
  words: ['Agents', 'Micro SaaS', 'Automate', 'Design'],
  foot: '✦ From idea to working software.',
}

export const facts: Fact[] = [
  { kind: 'image', caption: 'Craft', value: '18', suffix: '+', note: 'Years across design, front-end and GenAI', hue: 215, src: aiExperienceImg },
  { kind: 'disc', caption: 'In-house products', value: '3', note: 'Built, run and improved by the same team' },
  { kind: 'image', caption: 'Worldwide projects', value: '10', suffix: '+', note: 'Studios worked with', hue: 30, src: studiosWorkedWithImg },
]

export const products: Product[] = [
  {
    slug: 'ai-market-lens', name: 'AI Market Lens', hue: 205, href: '#contact',
    summary: 'B2B sales intelligence that reads social and map signals, scores accounts and pushes them to your CRM.',
  },
  {
    slug: 'paper-mind', name: 'Paper Mind', hue: 8, href: '#contact',
    summary: 'Upload a syllabus, get a GATE-style university exam paper ready for faculty review.',
  },
  {
    slug: 'postnexa', name: 'PostNexa', hue: 120, href: '#contact',
    summary: 'AI-written social posts with manager approval, scheduling, analytics and comment replies.',
  },
]

export const services: Service[] = [
  { title: 'AI agents & voice', body: 'Agents that research, qualify, call and reply, wired into the tools your team already uses.' },
  { title: 'Micro SaaS products', body: 'Focused products from idea to paying users: design, build, billing and launch.' },
  { title: 'Workflow automation', body: 'Lead capture, enrichment, follow-up and reporting that run on their own.' },
  { title: 'Product design', body: 'Interfaces and motion that make the smart part the easy part to use.' },
]
export const serviceWords = ['Agents', 'Micro SaaS', 'Automation', 'Design']

export const steps: Step[] = [
  { title: 'Discover', body: 'We map the job to be done, the data behind it and the one metric that proves the agent works.', points: ['Workflow audit', 'Success metric'], image: '/images/process/discover.jpg' },
  { title: 'Prototype', body: 'A working slice in days. You test it with real inputs before we commit to the full build.', points: ['Working demo', 'Real data test'], image: '/images/process/prototype.jpg' },
  { title: 'Build', body: 'Production code, evaluation sets, guardrails and a clean interface your team can maintain.', points: ['Evals + guardrails', 'Design system'], image: '/images/process/build.jpg' },
  { title: 'Launch + tune', body: 'We ship, watch real usage and tune prompts, flows and costs until the numbers hold.', points: ['Monitoring', 'Monthly tuning'], image: '/images/process/launch.jpg' },
]

/** SAMPLE CONTENT: replace with real client quotes, then set testimonialsAreSamples to false. */
export const testimonialsAreSamples = true
export const testimonials: Testimonial[] = [
  { quote: 'Sample quote. Two or three lines from a client about the problem they had and what changed after the agent went live.', name: 'Client name', role: 'Role, Company', project: 'AI agent project' },
  { quote: 'Sample quote. A short line about speed: how quickly the first working prototype arrived and how the build went.', name: 'Client name', role: 'Role, Company', project: 'Micro SaaS build' },
  { quote: 'Sample quote. A result with a number in it: hours saved each week, leads handled, or replies sent without manual work.', name: 'Client name', role: 'Role, Company', project: 'Workflow automation' },
]

export const serviceOptions = ['AI agent', 'Micro SaaS product', 'Workflow automation', 'Product design', 'Not sure yet']
