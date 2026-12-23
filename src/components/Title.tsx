import { Fragment, type CSSProperties } from "react";

// Chaque lettre monte derrière son mot, au rythme du défilement.
export function Title({ lines }: { lines: string[] }) {
  let i = 0;
  return (
    <h2 className="title" aria-label={lines.join(" ")}>
      {lines.map((line) => (
        <span className="line" key={line} aria-hidden="true">
          {line.split(" ").map((word, w) => (
            <Fragment key={w}>
              <span className="word">
                {[...word].map((c, n) => (
                  <span key={n} style={{ "--i": i++ } as CSSProperties}>
                    {c}
                  </span>
                ))}
              </span>{" "}
            </Fragment>
          ))}
        </span>
      ))}
    </h2>
  );
}
