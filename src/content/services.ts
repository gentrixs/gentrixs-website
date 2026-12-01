/* Services page copy. Edit text here; the page components read from this file.
   Capability lists are a first draft: check each line matches what Gentrixs really offers. */
import type { ServiceDetail } from '../types/content'

export const servicesMeta = {
  title: 'Services · Gentrixs',
  description: 'AI agents and voice, micro SaaS products, workflow automation and product design from Gentrixs, an independent AI studio in Coimbatore.',
}

export const servicesHero = {
  kicker: '✦ What we do',
  title: 'Where we do our best work',
}

export const servicesStatement = {
  text: 'Four focused practices where agents, product and design ship as one.',
  links: [
    { label: 'See the products', href: '/#products' },
    { label: "Let's talk", href: '/#contact' },
  ],
}

export const servicesMarquee = {
  words: ['Agents', 'Micro SaaS', 'Automation', 'Design'],
  caption: '✦ Built to grow with your team.',
}

export const serviceDetails: ServiceDetail[] = [
  {
    slug: 'ai-agents', title: 'AI agents & voice', tone: 'plate', shot: 0,
    caption: 'Wired into the tools your team already uses.',
    body: 'Agents that research, qualify, call and reply. Each one is built around a single job, tested on real inputs and measured against one number.',
    capabilities: ['Research and qualification agents', 'Inbound and outbound voice agents', 'CRM and helpdesk integration', 'Answers from your own documents', 'Evaluation sets and guardrails', 'Monitoring and cost tuning'],
  },
  {
    slug: 'micro-saas', title: 'Micro SaaS products', tone: 'ink', shot: 4,
    caption: 'From first idea to paying users.',
    body: 'Small, focused products that solve one problem well. We take them from scope to launch: design, build, billing and the first users.',
    capabilities: ['Product scope and roadmap', 'Interface and design system', 'Full-stack build', 'Sign-in, billing and subscriptions', 'Launch and analytics', 'Monthly improvements'],
  },
  {
    slug: 'automation', title: 'Workflow automation', tone: 'plate', shot: 2,
    caption: 'Runs on its own, reports back to you.',
    body: 'The repeat work between your tools, handled without a person in the loop: capture, enrich, follow up and report.',
    capabilities: ['Lead capture and enrichment', 'Follow-up sequences', 'CRM sync', 'Document and data pipelines', 'Scheduled reports', 'n8n and custom workflows'],
  },
  {
    slug: 'product-design', title: 'Product design', tone: 'ink', shot: 5,
    caption: 'Shaped alongside the build, not after it.',
    body: 'Interfaces and motion that make the smart part the easy part to use. Design decisions are tested in working prototypes.',
    capabilities: ['Flows and information architecture', 'Interface design', 'Design systems', 'Clickable prototypes', 'Motion and interaction', 'Usability testing'],
  },
]

export const servicesCta = {
  title: 'Have a job an agent could take over?',
  links: [
    { label: 'Start a project', href: '/#contact' },
    { label: 'How a project runs', href: '/#process' },
  ],
}

/** Tools the studio builds with. First draft: remove anything you do not use, add what is missing. */
export const techStack = {
  title: 'Tech stack',
  note: 'Proven tools, picked for the job. No lock-in to a single vendor.',
  groups: [
    { label: 'AI & agents', items: ['Claude', 'Vapi', 'n8n', 'Firecrawl'] },
    { label: 'Frontend', items: ['React', 'TypeScript', 'Tailwind CSS', 'GSAP'] },
    { label: 'Backend', items: ['FastAPI', 'Django', 'Python', 'Apify'] },
    { label: 'Data & hosting', items: ['Supabase', 'PostgreSQL', 'Docker', 'Vercel'] },
  ],
}

export const howWeWork = {
  title: 'How we work',
  note: 'Four steps, one after the other.',
  steps: [
    { title: 'Understand', body: 'We learn the job, the people who do it today and the number that proves the work is done well.', points: ['Workflow audit', 'Data check', 'Success metric'] },
    { title: 'Design', body: 'Flows, screens and agent behaviour are drawn and agreed before any heavy build starts.', points: ['User flows', 'Interface', 'Agent logic'] },
    { title: 'Build', body: 'Working software in short rounds. You test each round with real inputs.', points: ['Short rounds', 'Real data', 'Guardrails'] },
    { title: 'Refine', body: 'After launch we watch real use and tune prompts, flows and cost until the numbers hold.', points: ['Monitoring', 'Tuning', 'Monthly review'] },
  ],
}
