import { CERTIFICATIONS } from "@/lib/resume";

const About = () => (
  <section id="about" className="section shell about">
    <div className="about-story">
      <h2>About</h2>
      <p>
        I started with web apps, then got interested in everything around them:
        how they ship, where they run and what slows a team down. That led me to
        platform engineering.
      </p>
      <p>
        I joined Elanco as a trainee in October 2023 and became a senior
        engineer in April 2026. Along the way I co-owned the IT Innovation Lab
        and mentored two interns.
      </p>
    </div>
    <div className="certifications">
      <h3>Certifications</h3>
      <ul>
        {CERTIFICATIONS.map((item) => (
          <li key={item.name}>
            <strong>{item.name}</strong>
            <span>{item.detail}</span>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default About;
