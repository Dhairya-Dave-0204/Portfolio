import { Route, Routes } from 'react-router-dom'
import MainLayout from '@/layouts/MainLayout'
import Home from '@/pages/Home/Home'
import About from '@/pages/About/About'
import Projects from '@/pages/Projects/Projects'
import ProjectDetail from '@/pages/ProjectDetail/ProjectDetail'
import Experience from '@/pages/Experience/Experience'
import Skills from '@/pages/Skills/Skills'
import Resume from '@/pages/Resume/Resume'
import Contact from '@/pages/Contact/Contact'
import NotFound from '@/pages/NotFound/NotFound'

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="projects" element={<Projects />} />
        <Route path="projects/:slug" element={<ProjectDetail />} />
        <Route path="experience" element={<Experience />} />
        <Route path="skills" element={<Skills />} />
        <Route path="resume" element={<Resume />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
