import type { CSSProperties } from "react";
import RoleTitle from "@/components/role-title";
import Words from "@/components/words";
import { EDUCATION, ROLES } from "@/lib/resume";

const Experience = () => (
  <section id="experience" className="experience">
    <h2 className="section-title">Experience</h2>
    <ol className="roles">
      {ROLES.map((role, i) => (
        <li
          key={role.id}
          className="role"
          data-tone={role.tone}
          style={{ "--i": i } as CSSProperties}
        >
          <div className="role-bar">
            <h3>
              <RoleTitle>{role.title}</RoleTitle>
            </h3>
            <p>{role.period}</p>
          </div>
          <div className="role-body">
            <div>
              <p className="role-company">{role.company}</p>
              <p className="role-lead">
                <Words>{role.lead}</Words>
              </p>
            </div>
            <ul className="role-highlights">
              {role.highlights.map((item, n) => (
                <li key={item} style={{ "--n": n } as CSSProperties}>
                  {item}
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
