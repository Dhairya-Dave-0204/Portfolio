import PageHeader from "@/components/common/PageHeader";
import InternalLink from "@/components/common/InternalLink";
import CoreDisciplines from "./components/CoreDisciplines";
import FullStackSkills from "./components/FullStackSkills";
import MachineLearningSkills from "./components/MachineLearningSkills";
import DeveloperToolkit from "./components/DeveloperToolkit";
import SkillsInPractice from "./components/SkillsInPractice";

export default function Skills() {
  return (
    <>
      <PageHeader title="Skills">
        My technical interests span software engineering, data and machine
        learning. I enjoy working across different layers of an application,
        choosing the right technologies for the problem and bringing them
        together to build practical, maintainable solutions.
      </PageHeader>
      <CoreDisciplines />
      <FullStackSkills />
      <MachineLearningSkills />
      <DeveloperToolkit />
      <SkillsInPractice />
      <div className="wrap flex flex-wrap gap-6 pb-16">
        <InternalLink to="/projects">Explore projects</InternalLink>
        <InternalLink to="/experience">View experience</InternalLink>
      </div>
    </>
  );
}
