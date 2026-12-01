/* Contact page copy. Address, booking link and budget ranges are placeholders: check before launch. */
import { contact, serviceOptions } from './home'

export const contactMeta = {
  title: 'Contact · Gentrixs',
  description: 'Tell Gentrixs about your AI agent, micro SaaS or automation project. We reply within one business day.',
}

export const contactHero = {
  title: "Let's start something.",
  sub: 'We work with teams who value clarity, craft and long-term thinking.',
}

export const contactForm = {
  kicker: ['A short conversation is often', 'the best place to begin.'],
  title: "Let's work together",
  sub: ["We'd love to hear about your project.", 'We usually reply within one business day.'],
  services: serviceOptions,
  budgets: ['Under ₹2 lakh', '₹2 – 5 lakh', '₹5 – 15 lakh', '₹15 lakh +', 'Not sure yet'], // placeholder ranges
  /** Placeholder: replace with your Calendly / Cal.com link. Until then it opens an email. */
  bookingUrl: `mailto:${contact.email}?subject=${encodeURIComponent('Book a 30-minute call')}`,
}

export const contactInfo = {
  location: { title: 'Location', lines: ['Gentrixs', 'Address line (placeholder)', 'Coimbatore, Tamil Nadu', 'India'] },
  join: { title: 'Join us', lines: ['We work with people who care about craft, clarity and useful AI.', 'Send a short note and your work.'] },
  email: contact.email,
}

/** Full-screen "Let's talk" panel (header button). The form itself is the shared ContactForm. */
export const talkPanel = {
  kicker: '✦ Start a project',
  title: ["Let's build", 'something'],
  /** The last word of the headline cycles through these. */
  words: ['useful.', 'that ships.', 'that lasts.'],
  sub: 'Tell us about the job you want off your desk. We usually reply within one business day.',
  formTitle: 'Project inquiry',
  facts: [
    { label: 'Reply time', value: 'Within one business day' },
    { label: 'Based in', value: 'Coimbatore, India' },
    { label: 'Email', value: contact.email },
  ],
}
