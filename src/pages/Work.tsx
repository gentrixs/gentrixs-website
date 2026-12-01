import { workMeta } from '../content/work'
import { usePageMeta } from '../hooks/usePageMeta'
import { WorkCta } from '../sections/work/WorkCta'
import { WorkStage } from '../sections/work/WorkStage'

export function Work() {
  usePageMeta(workMeta.title, workMeta.description)
  return (
    <main>
      <WorkStage />
      <WorkCta />
    </main>
  )
}
