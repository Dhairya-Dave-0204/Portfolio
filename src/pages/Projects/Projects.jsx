import { useState } from 'react'
import PageHeader from '@/components/common/PageHeader'
import ProjectList from '@/components/projects/ProjectList'
import { getCategories, getVisibleProjects } from '@/data/projects'
import ProjectFilters from './components/ProjectFilters'

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const projects = getVisibleProjects().filter((p) => filter === 'All' || p.category === filter)
  return (
    <>
      <PageHeader title="Projects">Products, professional work and experiments.</PageHeader>
      <div className="wrap pb-16">
        <ProjectFilters options={['All', ...getCategories()]} value={filter} onChange={setFilter} />
        <ProjectList projects={projects} />
      </div>
    </>
  )
}
