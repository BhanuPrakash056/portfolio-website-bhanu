import type { CSSProperties } from "react";

/** A headline whose words slide up one after another. See app/story.css. */
const Words = ({ children }: { children: string }) =>
  children.split(" ").flatMap((word, i) => [
    i > 0 && " ",
    <span
      key={`${word}-${i}`}
      className="word"
      style={{ "--w": i } as CSSProperties}
    >
      <span>{word}</span>
    </span>,
  ]);

export default Words;
