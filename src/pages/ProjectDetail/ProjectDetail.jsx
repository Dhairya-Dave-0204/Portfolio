import { useParams } from "react-router-dom";
import NotFound from "@/pages/NotFound/NotFound";
import { getProjectBySlug } from "@/data/projects";
import { getCaseStudy } from "@/data/caseStudies";
import ProjectOverview from "./ProjectOverview";
import CaseStudyLayout from "./components/CaseStudyLayout";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  if (!project) return <NotFound />;
  const caseStudy = getCaseStudy(slug);
  return caseStudy ? (
    <CaseStudyLayout key={slug} project={project} caseStudy={caseStudy} />
  ) : (
    <ProjectOverview project={project} />
  );
}
