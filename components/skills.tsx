import { LINES, SKILLS, type Line } from "@/lib/resume";

const ORDER: Line[] = ["ai", "web", "cloud"];

const Skills = () => (
  <section id="skills" className="section shell">
    <h2>Skills</h2>
    <div className="skills">
      {ORDER.map((id) => (
        <div key={id}>
          <span aria-hidden="true" className="swatch" data-line={id} />
          <h3>{LINES.find((line) => line.id === id)?.name}</h3>
          <dl>
            {SKILLS[id].map((group) => (
              <div key={group.name}>
                <dt>{group.name}</dt>
                <dd>{group.items}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  </section>
);

export default Skills;
