import type { IconType } from "react-icons";
import { DatabaseZap, FileSearch, Grid3X3, Network, ScanEye } from "lucide-react";
import { SKILLS } from "@/data/skills";
import { VscVscode } from "react-icons/vsc";
import { SiBootstrap, SiCanva, SiClaude, SiCss, SiDocker, SiFastapi, SiFigma, SiFlask, SiGit, SiGithub, SiHtml5, SiHuggingface, SiJavascript, SiKeras, SiLinux, SiMongodb, SiMysql, SiN8N, SiNextdotjs, SiNodedotjs, SiNpm, SiNumpy, SiOpenai, SiOpencv, SiPandas, SiPostgresql, SiPostman, SiPrisma, SiPython, SiPytorch, SiReact, SiRedis, SiSass, SiScikitlearn, SiSqlite, SiTailwindcss, SiTensorflow, SiTypescript, SiYarn } from "react-icons/si";

// Brand marks for products; individual concept symbols for methods without a logo.
function localMark(name: string): IconType {
  return function LocalMark(props) {
    // Local SVGs preserve the original brand artwork and avoid external requests.
    return <img src={`/icons/skills/${name}.svg`} width={Number(props.size) || 24} height={Number(props.size) || 24} alt="" aria-hidden="true" />;
  };
}

export const SKILL_ICONS: Record<(typeof SKILLS)[number], IconType> = {
  PyTorch: SiPytorch, TensorFlow: SiTensorflow, Keras: SiKeras, NumPy: SiNumpy,
  Pandas: SiPandas, Matplotlib: localMark("matplotlib"), OpenCV: SiOpencv,
  "Scikit-learn": SiScikitlearn, Transformers: SiHuggingface, RAG: FileSearch,
  "Computer Vision": ScanEye, CNN: Network, "Vision Transformers": Grid3X3,
  React: SiReact, "Next.js": SiNextdotjs, TypeScript: SiTypescript, JavaScript: SiJavascript,
  "Tailwind CSS": SiTailwindcss, HTML5: SiHtml5, CSS3: SiCss, Sass: SiSass, Bootstrap: SiBootstrap,
  "Node.js": SiNodedotjs, Python: SiPython, Flask: SiFlask, FastAPI: SiFastapi,
  PostgreSQL: SiPostgresql, MySQL: SiMysql, SQLite: SiSqlite, Redis: SiRedis,
  MongoDB: SiMongodb, Prisma: SiPrisma, "Neon DB": localMark("neon"), "Vector DB": DatabaseZap,
  Git: SiGit, GitHub: SiGithub, Docker: SiDocker, Linux: SiLinux, n8n: SiN8N,
  Figma: SiFigma, Canva: SiCanva, "VS Code": VscVscode, Postman: SiPostman,
  npm: SiNpm, Yarn: SiYarn, Claude: SiClaude, Cursor: localMark("cursor"), ChatGPT: SiOpenai,
};
