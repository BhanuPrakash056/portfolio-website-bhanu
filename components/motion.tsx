"use client";

import { useEffect } from "react";

/** Everything that starts moving when it comes into view. See app/story.css. */
const PARTS =
  ".chapter, .section-title, .project-grid li, .hackathon h2, .hackathon .chapter-text, .pipeline, .role, .role-work > li, .skill-rows ul, .contact h2, .topics";

/** Marks each part as seen, once. Without JavaScript the page is still whole. */
const Motion = () => {
  useEffect(() => {
    const main = document.getElementById("content");
    if (!main) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          target.setAttribute("data-seen", "");
          observer.unobserve(target);
        }
      },
      // Anything already scrolled past counts too, for links that jump over it
      { rootMargin: "10000% 0px -15%" }
    );
    main.setAttribute("data-motion", "");
    for (const part of main.querySelectorAll(PARTS)) observer.observe(part);
    return () => observer.disconnect();
  }, []);

  return null;
};

export default Motion;
