import { PROJECTS, type Line, type Project } from "@/lib/resume";

const WORKFLOW = [
  { name: "Linear ticket", detail: "The work, written up" },
  {
    name: "Copilot agent skills",
    detail: "Custom skills for the Copilot CLI",
  },
  { name: "Pull request", detail: "Ready to deploy" },
];

const Feature = () => (
  <article className="feature wide">
    <div>
      <h4>Zero-touch ticket to pull request</h4>
      <p>
        A hackathon-winning workflow that takes a Linear ticket to a deployable
        pull request. I came up with the central idea, led the architecture and
        presented it at a company town hall.
      </p>
    </div>
    <ol aria-label="Steps in the workflow">
      {WORKFLOW.map((step) => (
        <li key={step.name}>
          <strong>{step.name}</strong>
          <span>{step.detail}</span>
        </li>
      ))}
    </ol>
  </article>
);

const ProjectStop = ({ project, line }: { project: Project; line: Line }) => (
  <article
    className={project.wide ? "project wide" : "project"}
    data-line={line}
  >
    <h4>{project.title}</h4>
    <p>{project.description}</p>
    <p className="project-tech">{project.tech}</p>
    {project.link && (
      <p className="project-link">
        <a href={project.link.href}>{project.link.label}</a>
      </p>
    )}
  </article>
);

const stops = (line: Line) =>
  PROJECTS[line].map((project) => (
    <ProjectStop key={project.title} project={project} line={line} />
  ));

const Projects = () => (
  <section id="projects" className="section shell">
    <h2>Projects</h2>
    <h3 className="line-name">AI and agents</h3>
    <div className="stops">
      <Feature />
      {stops("ai")}
    </div>
    <h3 className="line-name">Web platforms</h3>
    <div className="stops">{stops("web")}</div>
    <h3 className="line-name">Cloud and delivery</h3>
    <div className="stops">{stops("cloud")}</div>
  </section>
);

export default Projects;
