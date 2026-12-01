import { Blinds } from '../components/layout/Blinds'
import { servicesMeta } from '../content/services'
import { usePageMeta } from '../hooks/usePageMeta'
import { HowWeWork } from '../sections/services/HowWeWork'
import { ServiceRows } from '../sections/services/ServiceRows'
import { ServicesCta } from '../sections/services/ServicesCta'
import { ServicesStage } from '../sections/services/ServicesStage'
import { TechStack } from '../sections/services/TechStack'

export function Services() {
  usePageMeta(servicesMeta.title, servicesMeta.description)
  return (
    <main>
      <ServicesStage />
      <Blinds from="ink" to="plate" />
      <ServiceRows />
      <TechStack />
      <HowWeWork />
      <ServicesCta />
    </main>
  )
}
