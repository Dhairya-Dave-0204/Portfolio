import SystemArchitecture from './SystemArchitecture'
import ExperimentLineage from './ExperimentLineage'
import ExperimentWorkflow from './ExperimentWorkflow'
import ArchitectureEvolution from './ArchitectureEvolution'

const diagrams = { system: SystemArchitecture, lineage: ExperimentLineage, workflow: ExperimentWorkflow, evolution: ArchitectureEvolution }
export default function CaseStudyDiagram({ name }) {
  const Diagram = diagrams[name]
  return Diagram ? <figure className="my-5 border border-line bg-alt p-3 sm:p-5"><Diagram /></figure> : null
}
