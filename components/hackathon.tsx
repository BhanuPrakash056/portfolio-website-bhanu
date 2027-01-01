import { Badge } from "@/components/ui/badge";
import Words from "@/components/words";
import { HACKATHON } from "@/lib/resume";

const Hackathon = () => (
  <section id="hackathon" className="section hackathon" data-tone="green">
    <p className="chapter-when">{HACKATHON.label}</p>
    <h2>
      <Words>{HACKATHON.title}</Words>
    </h2>
    <p className="chapter-text">{HACKATHON.text}</p>
    <ul className="badges" aria-label="Built with">
      {HACKATHON.tech.map((name) => (
        <li key={name}>
          <Badge variant="outline">{name}</Badge>
        </li>
      ))}
    </ul>
    <div className="pipeline" aria-hidden="true">
      <div className="pipeline-track">
        <i />
      </div>
      {HACKATHON.steps.map((step) => (
        <div key={step} className="pipeline-stop">
          {step}
        </div>
      ))}
      <i className="pipeline-work" />
    </div>
  </section>
);

export default Hackathon;
