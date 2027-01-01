import { Fragment } from "react";
import { CERTIFICATIONS, SKILL_ROWS } from "@/lib/resume";

const Skills = () => (
  <section id="skills" className="section skills" data-tone="sun">
    <h2 className="section-title">Skills</h2>
    <div className="skill-rows">
      {SKILL_ROWS.map((row) => (
        <ul key={row[0]}>
          {row.map((skill, i) => (
            <Fragment key={skill}>
              {i > 0 && <li className="dot" aria-hidden="true" />}
              <li>{skill}</li>
            </Fragment>
          ))}
        </ul>
      ))}
    </div>
    <h3 className="sr-only">Certifications</h3>
    <ul className="certifications">
      {CERTIFICATIONS.map(({ short, name }) => (
        <li key={short}>
          <b>{short}</b>
          {name}
        </li>
      ))}
    </ul>
  </section>
);

export default Skills;
