import PageHeader from '@/components/common/PageHeader'
import ExperienceList from '@/components/experience/ExperienceList'
import { experience } from '@/data/experience'
export default function Experience() {
  return (
    <>
      <PageHeader title="Experience">
        Three internships across AI/ML, full-stack and frontend work.
      </PageHeader>
      <div className="wrap max-w-4xl pb-16">
        <ExperienceList items={experience} full />
      </div>
    </>
  )
}
