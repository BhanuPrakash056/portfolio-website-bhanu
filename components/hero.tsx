import RouteMap from "@/components/route-map";
import { AUTHOR } from "@/lib/site";
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from "@/lib/resume";

const Hero = () => (
  <section className="hero">
    <div className="shell">
      <h1>{AUTHOR}</h1>
      <div className="hero-intro">
        <p>
          Full-stack software engineer in Bengaluru. I’m on the platform team at
          Elanco, building AI agents and shared tools for other engineers.
        </p>
        <div className="buttons">
          <a className="button button-solid" href={`mailto:${EMAIL}`}>
            Email me
          </a>
          <a className="button" href={GITHUB_URL}>
            GitHub
          </a>
          <a className="button" href={LINKEDIN_URL}>
            LinkedIn
          </a>
        </div>
      </div>
    </div>
    <RouteMap />
  </section>
);

export default Hero;
