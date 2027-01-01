"use client";

import { useEffect, useRef } from "react";
import { SCENES } from "@/components/story-scenes";
import Words from "@/components/words";
import { CHAPTERS } from "@/lib/resume";

const Story = () => {
  const storyRef = useRef<HTMLDivElement>(null);

  // Browsers that can't tie an animation to scrolling play each picture once,
  // when it comes into view. The animations are in app/story.css.
  useEffect(() => {
    const story = storyRef.current;
    if (!story || CSS.supports("animation-timeline: view()")) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          target.setAttribute("data-seen", "");
          observer.unobserve(target);
        }
      },
      { rootMargin: "-40% 0px" }
    );
    story.setAttribute("data-play", "ready");
    for (const chapter of story.children) observer.observe(chapter);
    return () => observer.disconnect();
  }, []);

  return (
    <div id="story" ref={storyRef}>
      {CHAPTERS.map(({ scene, tone, when, title, text }, index) => {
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
