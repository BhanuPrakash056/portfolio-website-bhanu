import { Button } from "@/components/ui/button";
import { EMAIL, EMPLOYER, JOB_TITLE } from "@/lib/resume";

const Hero = () => (
  <section className="hero">
    <h1>
      <span className="hey">Hey, I’m</span>{" "}
      <span className="line">
        <span>Bhanu</span>
      </span>{" "}
      <span className="line">
        <span>
          Prakash R<i className="full-stop" aria-hidden="true" />
        </span>
      </span>
    </h1>
    <div className="hero-intro">
      <p>
        I’m a {JOB_TITLE} at {EMPLOYER}. Want to know how I got here? Keep
        scrolling.
      </p>
      <div className="buttons">
        <Button asChild size="lg" variant="inverse">
          <a href="#story">Start the story</a>
        </Button>
        <Button asChild size="lg" variant="outline">
          <a href={`mailto:${EMAIL}`}>Email me</a>
        </Button>
      </div>
    </div>
  </section>
);

export default Hero;
