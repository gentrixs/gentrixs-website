/* Shapes of the page content. When the backend is ready, the API should return these same shapes,
   so components do not change. */

export type NavItem = { label: string; href: string }

export type Fact = {
  kind: 'image' | 'disc'
  caption: string
  value: string
  suffix?: string
  note: string
  hue?: number // placeholder colour until the real image arrives
  src?: string // real image path
}

export type Product = {
  slug: string
  name: string
  summary: string
  image?: string // real product shot (1600x1100); placeholder gradient shows until set
  hue: number
  href: string
}

export type Service = { title: string; body: string }

/** `image` is a path under public/ (replace the generated art with your own, 1600x720 works well). */
export type Step = { title: string; body: string; points: string[]; image: string }

export type Testimonial = {
  quote: string
  name: string
  role: string
  project: string
  avatar?: string
}

export type ContactInfo = {
  email: string
  address: string
  city: string
  social: string[]
}

export type ContactPayload = {
  name: string
  email: string
  service: string
  message: string
  company?: string
  budget?: string
  website?: string // honeypot: must stay empty (bots fill it)
}

export type ServiceDetail = {
  slug: string
  title: string
  caption: string // short line above the media
  body: string
  capabilities: string[]
  tone: 'plate' | 'ink' // background of the media panel
  shot: number // which placeholder mockup (LabShot index) shows until `media` is set
  media?: string // real image or .mp4/.webm
}

export type WorkItem = {
  slug: string
  name: string
  summary: string
  href: string
  sample?: boolean // true = placeholder slot, not real work yet
  shot: number // placeholder mockup (LabShot index) until `media` is set
  media?: string // real image or .mp4/.webm, 10:7
  detail: WorkDetail
}

/** Case-study page (/work/:slug). */
export type WorkDetail = {
  tagline: string
  services: string[]
  challenge: string
  approach: string
  outcome: string
  whatWeDid: string[]
  /** right-hand media column, top to bottom: mockup index + backdrop hue, or a real image/video */
  gallery: Array<{ shot: number; hue: number; src?: string }>
}

export type ValueItem = { title: string; body: string }
