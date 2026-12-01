/* Work page copy. The three products are real; entries marked `sample: true` are placeholder slots:
   replace them with real projects (or delete them) before launch. */
import type { WorkItem } from '../types/content'

export const workMeta = {
  title: 'Work · Gentrixs',
  description: 'Products, agents and automation built by Gentrixs, an independent AI studio in Coimbatore.',
}

export const workHero = {
  title: 'Our work',
  sub: 'A curated showcase of AI agents, micro SaaS products and automation we design, build and run.',
}

const SAMPLE_DETAIL = {
  tagline: 'Placeholder. One line on what the product does and for whom.',
  services: ['AI Product Design', 'UI/UX Design', 'Web Development'],
  challenge: 'Placeholder. Describe the client, the problem they had and why it mattered. Two to four sentences.',
  approach: 'Placeholder. How the team tackled it: research, prototype, the key design or technical decision.',
  outcome: 'Placeholder. The result, ideally with a real number (time saved, leads handled, conversion change).',
  whatWeDid: ['Placeholder deliverable', 'Placeholder deliverable', 'Placeholder deliverable'],
}

export const workItems: WorkItem[] = [
  {
    slug: 'ai-market-mind', name: 'AI Market Mind', shot: 2, href: '/work/ai-market-mind',
    summary: 'Sales intelligence that reads social and map signals and pushes scored accounts to your CRM.',
    detail: {
      tagline: 'AI sales intelligence that finds, scores and delivers the right accounts to your CRM.',
      services: ['AI Product Design', 'Agent Engineering', 'Data Pipelines', 'CRM Integration'],
      challenge: 'Sales teams spend hours hunting for accounts that fit their ideal customer profile, jumping between social feeds, maps listings and spreadsheets. The signals exist, but they are scattered, noisy and go stale fast.',
      approach: 'We built agents that collect buying signals from social activity and Google Maps, enrich each company, score it against the ICP with a confidence level, and push only qualified accounts into the CRM. Every score shows why it was given.',
      outcome: 'Draft. Replace with a measured result, for example hours of research saved per rep each week or the share of pushed accounts that converted to meetings.',
      whatWeDid: ['Signal collection agents', 'ICP scoring with confidence', 'Enrichment pipeline', 'CRM push and sync', 'Dashboard and alerts'],
      gallery: [{ shot: 2, hue: 20 }, { shot: 0, hue: 210 }, { shot: 4, hue: 260 }],
    },
  },
  {
    slug: 'paper-mind', name: 'Paper Mind', shot: 3, href: '/work/paper-mind',
    summary: 'Turns a syllabus into a GATE-style university exam paper, ready for faculty review.',
    detail: {
      tagline: 'From syllabus to a review-ready, GATE-style exam paper in minutes.',
      services: ['AI Product Design', 'UI/UX Design', 'Web Development', 'Prompt Engineering'],
      challenge: 'Setting a balanced university exam takes faculty days: covering every unit, mixing difficulty levels and following the GATE pattern, while avoiding repeated or ambiguous questions.',
      approach: 'Faculty upload the syllabus, pick units and the paper pattern, and the system drafts questions unit by unit with marks, difficulty and answer keys. Guardrails check coverage and duplicates, and faculty edit everything before export.',
      outcome: 'Draft. Replace with a measured result, for example time to a first draft paper compared with the manual process.',
      whatWeDid: ['Syllabus parsing', 'Question generation with guardrails', 'Unit and difficulty balancing', 'Faculty review editor', 'Export to print format'],
      gallery: [{ shot: 3, hue: 0 }, { shot: 1, hue: 35 }, { shot: 4, hue: 200 }],
    },
  },
  {
    slug: 'postnexa', name: 'PostNexa', shot: 5, href: '/work/postnexa',
    summary: 'AI social posts with manager approval, scheduling, analytics and comment replies.',
    detail: {
      tagline: 'AI-written social posts with an approval step, scheduling and replies in one place.',
      services: ['AI Product Design', 'UI/UX Design', 'Web Development', 'Automation'],
      challenge: 'Marketing teams need to post often across channels, but every post still needs a manager to approve it, and comments pile up unanswered between campaigns.',
      approach: 'PostNexa drafts posts in the brand voice, routes them to a manager for approval, schedules them per channel, and suggests replies to comments. Analytics show what worked so the next drafts improve.',
      outcome: 'Draft. Replace with a measured result once the product is in use, for example posts published per week or reply time.',
      whatWeDid: ['AI post drafting', 'Approval workflow', 'Multi-channel scheduling', 'Comment reply suggestions', 'Analytics'],
      gallery: [{ shot: 5, hue: 320 }, { shot: 4, hue: 280 }, { shot: 1, hue: 340 }],
    },
  },
  { slug: 'sample-voice-agent', name: 'Sample project · Voice agent', shot: 1, href: '/work/sample-voice-agent', sample: true,
    summary: 'Placeholder. Replace with a real project: one line on the problem and the result.',
    detail: { ...SAMPLE_DETAIL, gallery: [{ shot: 1, hue: 30 }, { shot: 0, hue: 220 }] } },
  { slug: 'sample-agent-console', name: 'Sample project · Agent console', shot: 0, href: '/work/sample-agent-console', sample: true,
    summary: 'Placeholder. Replace with a real project: one line on the problem and the result.',
    detail: { ...SAMPLE_DETAIL, gallery: [{ shot: 0, hue: 15 }, { shot: 2, hue: 200 }] } },
  { slug: 'sample-launch', name: 'Sample project · Product launch', shot: 4, href: '/work/sample-launch', sample: true,
    summary: 'Placeholder. Replace with a real project: one line on the problem and the result.',
    detail: { ...SAMPLE_DETAIL, gallery: [{ shot: 4, hue: 250 }, { shot: 5, hue: 330 }] } },
]

export const workCta = {
  title: 'Your project could be next.',
  links: [
    { label: 'Start a project', href: '/#contact' },
    { label: 'See our services', href: '/services' },
  ],
}
