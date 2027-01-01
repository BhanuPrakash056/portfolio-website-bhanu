import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { EDUCATION, ROLES } from "@/lib/resume";

const Experience = () => (
  <section id="experience" className="section" data-tone="white">
    <h2 className="section-title">Experience</h2>
    <Accordion
      type="single"
      collapsible
      defaultValue={ROLES[0].id}
      className="roles"
    >
      {ROLES.map((role) => (
        <AccordionItem key={role.id} value={role.id}>
          <AccordionTrigger>
            <span className="role">
              <span className="role-title">{role.title}</span>
              <span>{role.company}</span>
              <span className="role-period">{role.period}</span>
            </span>
          </AccordionTrigger>
          <AccordionContent>
            <ul className="role-highlights">
              {role.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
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
