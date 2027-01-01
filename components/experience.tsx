import { Track } from "@/components/route-map";
import { ROLES } from "@/lib/resume";

const Experience = () => (
  <section id="experience" className="section shell">
    <h2>Experience</h2>
    <div className="roles">
      {ROLES.map((role) => (
        <article key={role.id} id={role.id} className="role route-row">
          <Track ai={role.ai} />
          <div className="role-body">
            <div className="role-heading">
              <h3>{role.title}</h3>
              <p>{role.company}</p>
              <p>{role.period}</p>
            </div>
            <div className="role-detail">
              <ul>
                {role.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <details>
                <summary>
                  More<span className="sr-only"> about {role.title}</span>
                </summary>
                <ul>
                  {role.more.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </details>
            </div>
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default Experience;
