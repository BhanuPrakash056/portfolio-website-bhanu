"use client";

import { type CSSProperties, useState } from "react";
import { Button } from "@/components/ui/button";
import { EMAIL } from "@/lib/resume";

const TOPICS = [
  {
    name: "Slow releases",
    line: "our releases take too long.",
    color: "var(--sun)",
  },
  {
    name: "Manual work",
    line: "we still do too much by hand.",
    color: "var(--pink)",
  },
  {
    name: "A migration",
    line: "we have a big migration to do.",
    color: "var(--mint)",
  },
  {
    name: "Security alerts",
    line: "our security alerts keep piling up.",
    color: "#ffffff",
  },
  {
    name: "Something else",
    line: "we’re stuck, and I’d like your help.",
    color: "var(--red)",
  },
];

/** Pick a problem, and the email to Bhanu is already started */
const ContactLetter = () => {
  const [picked, setPicked] = useState(0);
  const [copied, setCopied] = useState(false);
  const { name, line, color } = TOPICS[picked];

  const subject = encodeURIComponent(name);
  const body = encodeURIComponent(`Hey Bhanu, ${line}\n\n`);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // The address is on the page to select by hand
    }
  };

  return (
    <div className="contact-desk">
      <fieldset className="topics">
        <legend>Pick one, and I’ll start the email for you.</legend>
        {TOPICS.map((topic, n) => (
          <label
            key={topic.name}
            className="topic"
            style={{ "--n": n, background: topic.color } as CSSProperties}
          >
            <input
              type="radio"
              name="topic"
              checked={n === picked}
              onChange={() => setPicked(n)}
            />
            {topic.name}
          </label>
        ))}
      </fieldset>
      <div className="letter" style={{ background: color }}>
        <div className="letter-to">
          <span>To</span>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <button type="button" onClick={copy} aria-live="polite">
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
        <p key={picked} className="letter-text">
          Hey Bhanu, {line}
        </p>
        <Button asChild size="lg" className="letter-send">
          <a href={`mailto:${EMAIL}?subject=${subject}&body=${body}`}>
            Open in my email app
          </a>
        </Button>
      </div>
    </div>
  );
};

export default ContactLetter;
