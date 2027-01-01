import { SCENES } from "@/components/story-scenes";
import { Badge } from "@/components/ui/badge";
import Words from "@/components/words";
import { CHAPTERS } from "@/lib/resume";

const Story = () => {
  return (
    <div id="story">
      {CHAPTERS.map(({ scene, tone, when, title, text, tech }, index) => {
        const Scene = SCENES[scene];
        return (
          <section key={scene} className="chapter" data-tone={tone}>
            <div className="stage">
              <div className="chapter-steps" aria-hidden="true">
                {CHAPTERS.map((chapter, step) => (
                  <i
                    key={chapter.scene}
                    className={step < index ? "done" : undefined}
                  >
                    {step === index && <b />}
                  </i>
                ))}
              </div>
              <div>
                <p className="chapter-when">{when}</p>
                <h2>
                  <Words>{title}</Words>
                </h2>
                <p className="chapter-text">{text}</p>
                {tech && (
                  <ul className="badges chapter-tech" aria-label="Built with">
                    {tech.map((name) => (
                      <li key={name}>
                        <Badge variant="outline">{name}</Badge>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="scene" aria-hidden="true">
                <Scene />
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
};

export default Story;
