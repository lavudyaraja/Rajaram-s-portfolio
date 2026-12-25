"use client";

import { Printer, RotateCcw, Smartphone } from "lucide-react";
import { useEffect, useState } from "react";
import styles from "./katterprint.module.css";

// Each step: what phone A sees, what phone B sees, which phone holds the printer, and why.
const STEPS = [
  { a: "Ready to print", b: "Ready to print", holder: "", note: "Two people have paid. Both stand at the same printer." },
  { a: "Asking for the printer", b: "Asking for the printer", holder: "", note: "Both requests reach the server in the same moment." },
  { a: "Printing", b: "1 person ahead", holder: "A", note: "The database lets one job hold the printer. The second request cannot take it, so it waits." },
  { a: "Done", b: "Printing", holder: "B", note: "Phone A finishes and frees the printer. The next job in line gets it." },
  { a: "Done", b: "Done", holder: "", note: "Both sets of pages are out, in order, with nothing mixed up." },
];

export default function QueueDemo() {
  const [step, setStep] = useState(0);
  const last = step === STEPS.length - 1;
  useEffect(() => {
    if (step === 0 || last) return;
    const timer = window.setTimeout(() => setStep(value => value + 1), step === 1 ? 1100 : 2600);
    return () => window.clearTimeout(timer);
  }, [step, last]);
  const { a, b, holder, note } = STEPS[step];

  return <div className={styles.demo}>
    <div className={styles.stage}>
      {[["A", a], ["B", b]].map(([name, status]) => <div key={name} className={styles.phone} data-side={name} data-state={status === "Printing" ? "on" : status === "Done" ? "done" : "idle"}>
        <Smartphone size={30} strokeWidth={1.5} aria-hidden="true" /><strong>Phone {name}</strong><span>{status}</span>
      </div>)}
      <div className={styles.printer} data-busy={holder !== ""} data-step={step}>
        <Printer size={46} strokeWidth={1.4} aria-hidden="true" /><strong>{holder ? `Held by phone ${holder}` : "Free"}</strong>
      </div>
      <i className={styles.wire} data-side="A" data-live={step === 1 || holder === "A"} aria-hidden="true" />
      <i className={styles.wire} data-side="B" data-live={step === 1 || holder === "B"} aria-hidden="true" />
    </div>
    <div className={styles.demoFoot}>
      <p aria-live="polite">{note}</p>
      <button type="button" onClick={() => setStep(last ? 0 : 1)} disabled={step > 0 && !last}>{last ? <><RotateCcw size={16} aria-hidden="true" />Start again</> : "Both press Print"}</button>
    </div>
  </div>;
}
