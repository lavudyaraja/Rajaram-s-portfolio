import ProjectsPage from '@/components/home/projects/ProjectsSection'

export const metadata = { title: "AI and full-stack projects", description: "AI and full-stack projects by Rajaram Lavudya: KatterPrint, TomatoGuard AI, Quicklywash, TokenLoom, WritePermit, and more, with what each one does." }

export default function Projects() {
  return <main><h1 className="sr-only">Projects</h1><ProjectsPage /></main>
}
