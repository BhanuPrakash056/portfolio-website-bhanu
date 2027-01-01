import { SCENES } from "@/components/story-scenes";
import { CHAPTERS } from "@/lib/resume";

const Story = () => (
  <div id="story">
    {CHAPTERS.map(({ scene, tone, when, title, text }) => {
      const Scene = SCENES[scene];
      return (
        <section key={scene} className="chapter" data-tone={tone}>
          <div className="stage">
            <div>
              <p className="chapter-when">{when}</p>
              <h2>{title}</h2>
              <p className="chapter-text">{text}</p>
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

export default Story;
