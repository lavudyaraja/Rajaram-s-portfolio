import BlogSection from "@/components/home/blog/BlogSection";

export const metadata = { title: "Blog", description: "Notes by Rajaram Lavudya on Next.js, PyTorch, databases and building software." }

export default function BlogPage() {
  return <main><h1 className="sr-only">Blog</h1><BlogSection /></main>;
}
