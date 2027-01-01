import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { type GlyphId, PROJECTS } from "@/lib/resume";

/** How many pieces each picture has. They are placed in app/home.css. */
const GLYPH_PIECES: Record<GlyphId, string[]> = {
  steps: ["", "", ""],
  four: ["", "", "", ""],
  bars: ["", "", "", "", ""],
  loop: [""],
  gate: ["", "", ""],
  flip: ["2", "3"],
};

const Projects = () => (
  <section id="projects" className="section">
    <h2 className="section-title">Projects</h2>
    <ul className="project-grid">
      {PROJECTS.map((project) => (
        <li key={project.title}>
          <Card className="project-card" data-tone={project.tone}>
            <div
              className="glyph"
              data-glyph={project.glyph}
              aria-hidden="true"
            >
              {GLYPH_PIECES[project.glyph].map((text, i) => (
                <i key={i}>{text}</i>
              ))}
            </div>
            <div>
              <CardHeader className="gap-3 p-0">
                <CardTitle>
                  <h3>{project.title}</h3>
                </CardTitle>
                <CardDescription>{project.description}</CardDescription>
              </CardHeader>
              <CardContent className="badges p-0">
                {project.tech.map((name) => (
                  <Badge key={name} variant="outline">
                    {name}
                  </Badge>
                ))}
              </CardContent>
            </div>
          </Card>
        </li>
      ))}
    </ul>
  </section>
);

export default Projects;
