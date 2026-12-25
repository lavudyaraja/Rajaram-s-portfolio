import MotionLayer from "@/components/MotionLayer";
import { PROFILE } from "@/data/profile";
import { portfolioBody, portfolioDisplay } from "@/lib/fonts";
import { ArrowLeft, ArrowRight, ArrowUpRight, Download, Mail, MessageCircle } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./hireme.module.css";

export const metadata: Metadata = {
  title: "Hire Me",
  description: "Hire Rajaram Lavudya for machine learning, full-stack web, or AI app work. See KatterPrint, Quicklywash, and BiDCNet as proof.",
};

const MAIL = `mailto:${PROFILE.email}?subject=${encodeURIComponent("Working together")}`;
const WHATSAPP = "https://wa.me/917093221536?text=Hi%20Rajaram%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect!";

const PROOF = [
  { claim: "I can build a whole product.", name: "KatterPrint", image: "/images/katterprint.png", href: "/projects/katterprint/", link: "Read the case study", text: "A self-service printing platform. I built the website, the Android app, the admin and vendor dashboards, and the Razorpay payment flow." },
  { claim: "I can deliver for a client.", name: "Quicklywash", image: "/images/quicklywash.png", href: "https://quicklywash.com/", link: "Open quicklywash.com", text: "A laundry business needed bookings, payments, and rider pickups in one place. I built it on Next.js and PostgreSQL, and it is live." },
  { claim: "I can do the research too.", name: "BiDCNet", image: "/images/tomatoguard.png", href: "https://tomatoguard-ai.vercel.app/", link: "Try it in TomatoGuard AI", text: "At the University of Delhi I proposed a CNN-Transformer for plant disease. It reached 99.03% accuracy on the PlantVillage Tomato dataset." },
];

const OFFERS = [
  { title: "Machine learning", text: "Image classification and other models, from cleaning the data to testing the result.", tools: "PyTorch, TensorFlow, scikit-learn" },
  { title: "Web and mobile products", text: "Sites, dashboards, payments, and the backend behind them.", tools: "Next.js, TypeScript, FastAPI, PostgreSQL" },
  { title: "AI apps", text: "Chat over your documents with cited sources, and agents that use your tools.", tools: "RAG, vector search, LLM APIs, MCP" },
];

const STEPS = [
  { title: "You tell me the problem", text: "Send a few lines by email or WhatsApp. I reply within 24 hours." },
  { title: "We agree on the scope", text: "You get a clear list of what I will build, the timeline, and the trade-offs." },
  { title: "You see it as it grows", text: "I share working versions before the deadline, so nothing is a surprise." },
  { title: "You own the result", text: "I hand over code your team can read, extend, and maintain." },
];

const FACTS = [
  ["Open to", "Full-time, internship, and freelance work"],
  ["Where", "Remote, hybrid, or on-site"],
  ["Based in", PROFILE.location],
  ["Start", "Available immediately"],
];

export default function HireMe() {
  return <main className={`${styles.page} ${portfolioBody.className}`}>
    <div className={styles.container}>
      <nav className={styles.top} aria-label="Page">
        <Link href="/"><ArrowLeft size={17} aria-hidden="true" />Portfolio</Link>
        <a href={PROFILE.resume} download="Rajaram_Lavudya_Resume.pdf"><Download size={16} aria-hidden="true" />Download CV</a>
      </nav>

      <header className={styles.hero}>
        <h1 className={portfolioDisplay.className}>Bring me the problem. <span>I’ll build the whole thing.</span></h1>
        <div className={styles.heroSide}>
          <p>I’m Rajaram, an ML engineer and full-stack developer. One person for the model, the backend, and the screen people use.</p>
          <div className={styles.actions}>
            <a href={MAIL} className={styles.primary}>Email me<span><ArrowUpRight size={18} aria-hidden="true" /></span></a>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className={styles.secondary}><MessageCircle size={17} aria-hidden="true" />WhatsApp</a>
          </div>
        </div>
      </header>

      <dl className={styles.facts}>{FACTS.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>

      <section className={styles.proof} aria-label="Proof of work">
        {PROOF.map(({ claim, name, image, href, link, text }) => <article key={name}>
          <div className={styles.shot} data-reveal="shot"><Image src={image} alt={`${name} home screen`} width={1440} height={900} sizes="(max-width: 767px) 92vw, 55vw" /></div>
          <div className={styles.copy}>
            <h2 className={portfolioDisplay.className}>{claim}</h2>
            <p><strong>{name}.</strong> {text}</p>
            {href.startsWith("/") ? <Link href={href}>{link}<ArrowRight size={16} aria-hidden="true" /></Link> : <a href={href} target="_blank" rel="noopener noreferrer">{link}<ArrowUpRight size={16} aria-hidden="true" /></a>}
          </div>
        </article>)}
      </section>

      <section className={styles.offers} aria-labelledby="offers-heading">
        <h2 id="offers-heading" className={portfolioDisplay.className}>What you can hire me for</h2>
        <ul>{OFFERS.map(({ title, text, tools }) => <li key={title}><h3 className={portfolioDisplay.className}>{title}</h3><p>{text}</p><span>{tools}</span></li>)}</ul>
      </section>

      <section className={styles.steps} aria-labelledby="steps-heading">
        <h2 id="steps-heading" className={portfolioDisplay.className}>How we’d work together</h2>
        <ol>{STEPS.map(({ title, text }) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol>
      </section>

      <section className={styles.close} aria-labelledby="close-heading">
        <h2 id="close-heading" className={portfolioDisplay.className}>What are you building?</h2>
        <a href={MAIL} className={portfolioDisplay.className}><Mail size={24} aria-hidden="true" />{PROFILE.email}</a>
        <div>
          <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={PROFILE.upwork} target="_blank" rel="noopener noreferrer">Upwork</a>
        </div>
      </section>
    </div>
    <MotionLayer />
  </main>;
}
