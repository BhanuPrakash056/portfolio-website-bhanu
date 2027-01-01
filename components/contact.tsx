import type { CSSProperties } from "react";
import { Button } from "@/components/ui/button";
import Words from "@/components/words";
import {
  CONTACT_FORM_URL,
  EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
} from "@/lib/resume";

const Contact = () => (
  <section id="contact" className="contact" data-tone="green">
    <h2>
      <Words>What is your team stuck on?</Words>
    </h2>
    <p>Email me, or answer four short questions in the form. I read both.</p>
    <a className="contact-email" href={`mailto:${EMAIL}`}>
      {EMAIL}
    </a>
    <div className="buttons">
      <Button asChild size="lg" variant="inverse">
        <a href={CONTACT_FORM_URL}>Open the form</a>
      </Button>
      <Button asChild size="lg" variant="outline">
        <a href={LINKEDIN_URL}>LinkedIn</a>
      </Button>
      <Button asChild size="lg" variant="outline">
        <a href={GITHUB_URL}>GitHub</a>
      </Button>
    </div>
    <div className="pile" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((n) => (
        <i key={n} style={{ "--n": n } as CSSProperties} />
      ))}
    </div>
  </section>
);

export default Contact;
