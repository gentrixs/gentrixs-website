import { homeMeta } from '../content/home'
import { usePageMeta } from '../hooks/usePageMeta'
import { Blinds } from '../components/layout/Blinds'
import { Contact } from '../sections/Contact'
import { Facts } from '../sections/Facts'
import { Lab } from '../sections/Lab'
import { Process } from '../sections/Process'
import { Products } from '../sections/Products'
import { Services } from '../sections/Services'
import { Stage } from '../sections/Stage'
import { Testimonials } from '../sections/Testimonials'

/* Section order matters: each section creates its ScrollTriggers in this order, which keeps
   the pinned sections' scroll offsets correct. Add new sections in the place they appear. */
export function Home() {
  usePageMeta(homeMeta.title, homeMeta.description)
  return (
    <main>
      <Stage />
      <Blinds from="ink" to="plate" />
      <Facts />
      <Products />
      <Services />
      <Blinds from="ink" to="plate" />
      <Process />
      <Testimonials />
      <Lab />
      <Blinds from="plate" to="ink" />
      <Contact />
    </main>
  )
}
