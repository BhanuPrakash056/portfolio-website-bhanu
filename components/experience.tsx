import { Badge } from "@/components/ui/badge";
import Words from "@/components/words";
import { EDUCATION, ROLES } from "@/lib/resume";

const Experience = () => (
  <section id="experience" className="experience">
    <h2 className="section-title">Experience</h2>
    <ol className="roles">
      {ROLES.map((role) => (
        <li key={role.id} className="role" data-tone={role.tone}>
          <div className="role-bar">
            <h3>{role.title}</h3>
            <p>{role.period}</p>
          </div>
          <div className="role-body">
            <div className="role-head">
              <p className="role-company">{role.company}</p>
              <p className="role-lead">
                <Words>{role.lead}</Words>
              </p>
            </div>
            <ul className="role-work">
              {role.work.map(({ title, text, tech }) => (
                <li key={title}>
                  <h4>{title}</h4>
                  <p>{text}</p>
                  {tech && (
                    <ul className="badges" aria-label="Built with">
                      {tech.map((name) => (
                        <li key={name}>
                          <Badge variant="outline">{name}</Badge>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
    <div className="education">
      <h3>Education</h3>
      <p>
        <b>{EDUCATION.degree}</b>
        {EDUCATION.school}
      </p>
    </div>
  </section>
);

export default Experience;
