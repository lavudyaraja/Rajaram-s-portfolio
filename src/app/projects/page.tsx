import ProjectsPage from '@/components/home/projects/ProjectsSection'

export const metadata = { title: "Projects", description: "AI and full-stack projects by Rajaram Lavudya, including KatterPrint, TomatoGuard AI and Quicklywash." }

export default function Projects() {
  return <main><h1 className="sr-only">Projects</h1><ProjectsPage /></main>
}
