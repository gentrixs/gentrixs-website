/* About page copy. Edit text here; the page reads from this file.
   Everything below is a first draft written from what is already on the site:
   check each line matches the real Gentrixs story before launch. */
import type { ValueItem } from '../types/content'

export const aboutMeta = {
  title: 'About · Gentrixs',
  description: 'Gentrixs is an independent AI studio in Coimbatore building agents, micro SaaS products and automation that take real work off a team\'s desk.',
}

export const aboutHero = {
  title: ['An independent AI studio', 'building agents and products that', "take real work off your desk."],
  capTop: ['At the intersection of AI,', 'product and design.'],
  capLeft: ['We design and build agents,', 'micro SaaS and automation', 'that hold up in daily use.'],
  capRight: ['Meet the agent.', 'Move across the strips.'],
  words: ['Think', 'Build', 'Automate', 'Refine'],
}

export const aboutIntro = {
  label: 'At Gentrixs.',
  statement: 'We build around one job at a time. Every project is designed, built and tuned by the same hands, from the first call to the numbers after launch.',
}

export const aboutValues: { title: string; sub: string; items: ValueItem[]; caption: string } = {
  title: 'Our values',
  sub: 'A small studio with clear rules for how we work and what we ship.',
  items: [
    { title: 'Useful before clever', body: 'We start from the job to be done. If an agent does not save real time, it does not ship.' },
    { title: 'Honest about AI', body: 'No inflated promises. We say what a model can and cannot do, and show it on your own data.' },
    { title: 'Built to last', body: 'Systems and products made to keep working after launch, with monitoring and room to grow.' },
    { title: 'Focused scope', body: 'One problem at a time, done well, before the next one starts.' },
    { title: 'Measured results', body: 'Every build is tied to one number that proves the work is done well.' },
    { title: 'Craft in the details', body: 'Interface, motion and wording get the same care as the model behind them.' },
  ],
  caption: '✦ What we believe shows in the work.',
}

/** Steps come from `howWeWork` in content/services.ts, so both pages stay in step. */
export const aboutProcess = {
  label: 'Our process',
  sub: ['A repeatable method,', 'applied to every project.'],
}

export const aboutCta = {
  title: 'Tell us about the work you want off your desk.',
  links: [
    { label: 'Start a project', href: '/contact' },
    { label: 'See the work', href: '/work' },
  ],
}
