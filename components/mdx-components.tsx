import type { ComponentProps } from "react";
import type { MDXComponents } from "mdx/types";
import type { StaticImageData } from "next/image";

type PreProps = ComponentProps<"pre"> & { icon?: unknown };

// Fumadocs passes the language logo as raw SVG text in `icon`. Drop it, or it
// ends up as an attribute in the HTML. Long lines scroll inside the block, so
// it needs to be focusable for keyboard scrolling.
const Pre = ({ icon: _icon, ...props }: PreProps) => (
  <pre {...props} tabIndex={0} />
);

const Table = (props: ComponentProps<"table">) => (
  <div className="table-scroll" role="region" aria-label="Table" tabIndex={0}>
    <table {...props} />
  </div>
);

type ImgProps = Omit<ComponentProps<"img">, "src"> & {
  src?: string | StaticImageData;
};

// Local images arrive as imports with their size. next/image can't optimise
// them in a static export, so a plain <img> is all that is needed.
const Img = ({ src, alt = "", ...props }: ImgProps) => {
  const image =
    typeof src === "object"
      ? { src: src.src, width: src.width, height: src.height }
      : { src };
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img loading="lazy" decoding="async" {...image} {...props} alt={alt} />
  );
};

export const mdxComponents: MDXComponents = {
  pre: Pre,
  table: Table,
  img: Img,
};
