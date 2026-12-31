import PageHeader from '@/components/common/PageHeader'
import { introduction } from '@/data/about'

export default function AboutIntro() {
  return (
    <PageHeader title="About">
      {introduction[0]}
      <span className="block mt-4">{introduction[1]}</span>
    </PageHeader>
  )
}
