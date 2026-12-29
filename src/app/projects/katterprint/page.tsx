import MotionLayer from "@/components/MotionLayer";
import { PROFILE } from "@/data/profile";
import { portfolioBody, portfolioDisplay } from "@/lib/fonts";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import QueueDemo from "./QueueDemo";
import styles from "./katterprint.module.css";

export const metadata: Metadata = {
  title: "KatterPrint case study",
  description: "How Rajaram Lavudya built KatterPrint, a self-service printing platform: the Android app, the backend, the dashboards, and the hard parts in between.",
};

const FLOW = [
  ["Upload", "Pick a PDF, a photo, or an Office file on your phone."],
  ["Scan", "Scan the QR code on the printer in front of you."],
  ["Pay", "Choose pages, colour, and copies, then pay."],
  ["Print", "The pages come out. Nobody else handled your file."],
];

const PARTS = [
  ["Android app", "Kotlin and Jetpack Compose. Uploads, a document scanner, payment, live print status, and history."],
  ["Backend", "Node.js and Express with Prisma and PostgreSQL. Orders, the print queue, refunds, and vendor payouts."],
  ["Dashboards", "Next.js and TypeScript. Admins run the platform. Shop owners see their printers, orders, and complaints."],
  ["Website", "Next.js. It explains the service and brings in new shop owners."],
];

const DECISIONS = [
  {
    title: "Pay for one page, print fifty?",
    problem: "The phone talks to the printer directly, so the app could ask for more than the customer paid for.",
    answer: "After payment the server gives that phone a pass for that job. It works once, it expires, and it matches the exact settings that were paid for.",
  },
  {
    title: "The phone loses internet to print",
    problem: "Joining the printer’s own Wi-Fi drops the phone’s internet. To the server, it looks like the customer left.",
    answer: "The phone holds the printer for as long as a whole print can take, and silence is expected. When the time runs out, the printer goes to the next person.",
  },
  {
    title: "Did it print or not?",
    problem: "If the connection breaks halfway, trying again could print and charge for the same pages twice.",
    answer: "A job that may have reached the printer is never repeated in silence. The order stays paid, and the customer can print again or raise a complaint.",
  },
  {
    title: "How long is the wait?",
    problem: "People in a queue want a time. But jams and sleeping printers would make any number a guess.",
    answer: "The app shows how many people are ahead, which is always true. It does not show a made-up time.",
  },
];

export default function KatterPrintCaseStudy() {
  return <main className={`${styles.page} ${portfolioBody.className}`}>
    <div className={styles.container}>
      <nav className={styles.top} aria-label="Page">
        <Link href="/#projects"><ArrowLeft size={17} aria-hidden="true" />All projects</Link>
        <a href="https://katterprint.com/" target="_blank" rel="noopener noreferrer">Open katterprint.com<ArrowUpRight size={16} aria-hidden="true" /></a>
      </nav>

      <header className={styles.hero}>
        <h1 className={portfolioDisplay.className}>KatterPrint</h1>
        <p className={portfolioDisplay.className}>Print from your phone at any KatterPrint machine, without a queue or a shopkeeper. I built the app, the backend, and the dashboards behind it.</p>
      </header>
      <div className={styles.cover} data-reveal="shot"><Image src="/images/katterprint.webp" alt="KatterPrint home page: Print from your phone. Skip the queue." width={1873} height={887} priority sizes="(max-width: 1280px) 94vw, 1184px" /></div>

      <section className={styles.flow} aria-labelledby="flow-heading">
        <h2 id="flow-heading" className={portfolioDisplay.className}>Four steps for the customer</h2>
        <ol>{FLOW.map(([title, text]) => <li key={title}><h3 className={portfolioDisplay.className}>{title}</h3><p>{text}</p></li>)}</ol>
      </section>

      <section className={styles.queue} aria-labelledby="queue-heading">
        <div>
          <h2 id="queue-heading" className={portfolioDisplay.className}>The hard part: one printer, two phones</h2>
          <p>Checking “is the printer free?” and then taking it leaves a gap, and two phones can both slip through. So the rule lives in the database: a printer can belong to one job at a time, and the second request fails safely into the queue.</p>
          <p>Places in line come from the database too, never from a phone’s clock.</p>
        </div>
        <QueueDemo />
      </section>

      <section className={styles.decisions} aria-labelledby="decisions-heading">
        <h2 id="decisions-heading" className={portfolioDisplay.className}>Four more problems I had to solve</h2>
        <div>{DECISIONS.map(({ title, problem, answer }) => <article key={title}><h3 className={portfolioDisplay.className}>{title}</h3><p>{problem}</p><p className={styles.answer}>{answer}</p></article>)}</div>
      </section>

      <section className={styles.parts} aria-labelledby="parts-heading">
        <h2 id="parts-heading" className={portfolioDisplay.className}>What I built</h2>
        <dl>{PARTS.map(([title, text]) => <div key={title}><dt className={portfolioDisplay.className}>{title}</dt><dd>{text}</dd></div>)}</dl>
      </section>

      <footer className={styles.end}>
        <h2 className={portfolioDisplay.className}>Need something like this built?</h2>
        <div><a href={`mailto:${PROFILE.email}?subject=${encodeURIComponent("I read the KatterPrint case study")}`}>Email me<ArrowUpRight size={18} aria-hidden="true" /></a><Link href="/hireme/">How I work</Link></div>
      </footer>
    </div>
    <MotionLayer />
  </main>;
}
