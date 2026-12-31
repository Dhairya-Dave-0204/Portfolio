import PageHeader from '@/components/common/PageHeader'
import InternalLink from '@/components/common/InternalLink'
import SkillsList from '@/components/skills/SkillsList'
import { skills } from '@/data/skills'
export default function Skills() {
  return (
    <>
      <PageHeader title="Skills">What I work with.</PageHeader>
      <div className="wrap pb-16">
        <SkillsList skills={skills} />
        <InternalLink to="/projects">See them used in projects</InternalLink>
      </div>
    </>
  )
}
