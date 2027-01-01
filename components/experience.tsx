import type { CSSProperties } from "react";
import Words from "@/components/words";
import { EDUCATION, ROLES } from "@/lib/resume";

/** Months since year 0, so two dates can be subtracted. */
const toMonths = ([year, month]: [number, number]) => year * 12 + month - 1;

const today = new Date();
const firstYear = Math.min(...ROLES.map((role) => role.from[0]));
const start = toMonths([firstYear, 1]);
const end = toMonths([today.getFullYear(), today.getMonth() + 1]) + 1;
// A year that has only just begun has no room for its label.
const years = Array.from(
  { length: Math.ceil((end - start - 5) / 12) },
  (_, i) => firstYear + i
);
const percent = (months: number) => `${(months / (end - start)) * 100}%`;

const Experience = () => (
  <section id="experience" className="experience">
    <h2 className="section-title">Experience</h2>
    <ol className="roles">
      {ROLES.map((role, i) => {
        const from = toMonths(role.from);
        const to = role.to ? toMonths(role.to) + 1 : end;
        return (
          <li
            key={role.id}
            className="role"
            data-tone={role.tone}
            style={{ "--i": i } as CSSProperties}
          >
            <div className="role-bar">
              <h3>{role.title}</h3>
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
              <div className="role-time" aria-hidden="true">
                <div className="role-track">
                  <i
                    style={
                      {
                        "--start": percent(from - start),
                        "--length": percent(to - from),
                      } as CSSProperties
                    }
                  />
                </div>
                <div className="role-years">
                  {years.map((year, n) => (
                    <span
                      key={year}
                      style={{ "--at": percent(n * 12) } as CSSProperties}
                    >
                      {year}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </li>
        );
      })}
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
