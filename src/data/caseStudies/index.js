// Register approved case studies here as they are completed.
// Optional fields: overview {problem, objective, solution}, contributions [string],
// technologyGroups [{title, technologies: [string]}], architecture {description,
// layers: [{title, description, technologies: [string]}]}, workflows [{title, steps: [string]}],
// decisions [{title, context, decision, rationale}], challenges [{title, problem, solution}],
// methodology {description, steps: [string]}, outcomes, limitations, futureImprovements [string].
import { experimlCaseStudy } from "./experiml"
const caseStudies = [experimlCaseStudy]
export const getCaseStudy = (slug) => caseStudies.find((study) => study.slug === slug)
