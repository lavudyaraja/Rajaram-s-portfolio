import CombinedSkills from '@/components/home/skills/CombinedSkills'

export const metadata = { title: "ML and full-stack skills", description: "The tools Rajaram Lavudya works with: PyTorch and TensorFlow for models, RAG and agents for LLM apps, and Next.js and PostgreSQL for products." }

export default function Skills() {
  return <main><h1 className="sr-only">Skills</h1><CombinedSkills /></main>
}
