import { Blinds } from '../components/layout/Blinds'
import { aboutMeta } from '../content/about'
import { usePageMeta } from '../hooks/usePageMeta'
import { AboutCta } from '../sections/about/AboutCta'
import { AboutHero } from '../sections/about/AboutHero'
import { AboutIntro } from '../sections/about/AboutIntro'
import { AboutProcess } from '../sections/about/AboutProcess'
import { AboutValues } from '../sections/about/AboutValues'

export function About() {
  usePageMeta(aboutMeta.title, aboutMeta.description)
  return (
    <main>
      <AboutHero />
      <AboutIntro />
      <AboutValues />
      <Blinds from="plate" to="ink" />
      <AboutProcess />
      <AboutCta />
    </main>
  )
}
