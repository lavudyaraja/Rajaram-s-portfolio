"use client";

import { PROFILE } from "@/data/profile";
import { portfolioBody, portfolioDisplay } from "@/lib/fonts";
import { ArrowUpRight, Play } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import styles from "./TokenLoomSection.module.css";

const URL = "https://llmlearning-six.vercel.app/";
const WORDS = ["The", "cat", "slept", "because", "it", "was", "tired"];
// The simplified example from TokenLoom's own home page: how much each word looks at the others.
const LOOKS = [
  [3, 5, 1, 0, 0, 0, 0],
  [2, 4, 3, 0, 1, 0, 1],
  [0, 6, 3, 1, 1, 0, 1],
  [0, 1, 4, 3, 1, 1, 4],
  [1, 9, 1, 0, 2, 0, 2],
  [0, 1, 0, 1, 4, 3, 4],
  [0, 5, 2, 1, 4, 1, 3],
];
const FACTS = [["36", "short lessons"], ["7", "stages, from the idea to a mini GPT"], ["Free", "with no account needed"]];
const VIDEOS = [
  { id: "iahLzGjMa8M", title: "Why AI forgets what you told it" },
  { id: "lEc8NOkTGR4", title: "Your click travels under the ocean" },
  { id: "Ktel7nRrAPs", title: "Turn voice notes into clean notes with AI" },
];
const y = (index: number) => 24 + index * 48;

export default function TokenLoomSection() {
  const [picked, setPicked] = useState(4);
  const total = LOOKS[picked].reduce((sum, value) => sum + value, 0);
  const shares = LOOKS[picked].map(value => value / total);
  const strongest = shares.indexOf(Math.max(...shares));

  return <section id="tokenloom" aria-labelledby="tokenloom-heading" className={`${styles.section} ${portfolioBody.className}`}>
    <div className={styles.container}>
      <div className={styles.panel}>
        <div className={styles.copy}>
          <h2 id="tokenloom-heading" className={`${styles.heading} ${portfolioDisplay.className}`}>Learn how ChatGPT works. Then build a small one.</h2>
          <p className={styles.lead}>I built TokenLoom for students and developers who know basic Python. Every lesson pairs plain words with something you can touch, like the demo here.</p>
          <dl className={styles.facts}>{FACTS.map(([value, label]) => <div key={label}><dt>{label}</dt><dd className={portfolioDisplay.className}>{value}</dd></div>)}</dl>
          <a href={URL} target="_blank" rel="noopener noreferrer" className={styles.open}>Open TokenLoom<ArrowUpRight size={18} aria-hidden="true" /></a>
        </div>

        <figure className={styles.demo}>
          <div className={styles.threads}>
            <div className={styles.words} role="group" aria-label="Choose a word">
              {WORDS.map((word, index) => <button key={word} type="button" aria-pressed={picked === index} onClick={() => setPicked(index)} onPointerEnter={event => { if (event.pointerType === "mouse") setPicked(index); }}>{word}</button>)}
            </div>
            <svg viewBox="0 0 200 336" preserveAspectRatio="none" aria-hidden="true">
              {shares.map((share, index) => <path key={`${picked}-${index}`} pathLength={1} d={`M0 ${y(picked)} C 90 ${y(picked)}, 110 ${y(index)}, 200 ${y(index)}`} style={{ strokeWidth: 1 + share * 17, opacity: 0.12 + share * 1.35, animationDelay: `${index * 22}ms` }} />)}
            </svg>
            <ul className={styles.words}>
              {WORDS.map((word, index) => <li key={word} data-strong={index === strongest}><span>{word}</span><b>{Math.round(shares[index] * 100)}%</b></li>)}
            </ul>
          </div>
          <figcaption aria-live="polite">“{WORDS[picked]}” looks mostly at “{WORDS[strongest]}”. <span>This is attention, in a simplified example. Pick another word.</span></figcaption>
        </figure>
      </div>

      <div className={styles.watch}>
        <h3 className={portfolioDisplay.className}>Prefer to watch? ByteYaar, in simple Hindi.</h3>
        <a href={PROFILE.youtube} target="_blank" rel="noopener noreferrer">All videos<ArrowUpRight size={16} aria-hidden="true" /></a>
      </div>
      <ul className={styles.videos}>{VIDEOS.map(({ id, title }) => <li key={id} data-reveal=""><a href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noopener noreferrer"><span className={styles.thumb}><Image src={`/images/videos/${id}.jpg`} alt="" width={640} height={360} sizes="(max-width: 767px) 90vw, 30vw" /><i aria-hidden="true"><Play size={18} fill="currentColor" /></i></span><strong>{title}</strong></a></li>)}</ul>
    </div>
  </section>;
}
