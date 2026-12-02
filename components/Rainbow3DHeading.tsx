import React from "react";

const RAINBOW_PALETTE = [
  "#FF4D6D", // Strawberry Red
  "#FF9F1C", // Sunny Orange
  "#FFE135", // Sunflower Gold
  "#4ADE80", // Fresh Emerald
  "#38BDF8", // Sky Blue
  "#C084FC", // Lavender Violet
];

interface Rainbow3DHeadingProps {
  lines: string[];
  as?: "h1" | "h2" | "h3" | "span";
  variant?: "solid" | "hollow";
  className?: string;
}

/**
 * Renders bold, multi-color rainbow letters — either solid with 3D white outline
 * or hollow/transparent inside with sharp 3D embossed rainbow outlines.
 */
export function Rainbow3DHeading({
  lines,
  as: Tag = "h2",
  variant = "solid",
  className = "",
}: Rainbow3DHeadingProps) {
  let colorIndex = 0;
  const isHollow = variant === "hollow";

  return (
    <Tag
      className={`${isHollow ? "" : "rainbow-3d-wrap "}font-heading font-black tracking-tight ${className}`}
    >
      {lines.map((line, lineIdx) => (
        <span key={lineIdx} className={Tag === "span" ? "inline" : "block"}>
          {line.split(" ").map((word, wordIdx, wordsArr) => (
            <React.Fragment key={wordIdx}>
              <span className="inline-block whitespace-nowrap">
                {Array.from(word).map((char, charIdx) => {
                  const color = RAINBOW_PALETTE[colorIndex % RAINBOW_PALETTE.length];
                  colorIndex += 1;
                  return (
                    <span
                      key={charIdx}
                      style={
                        isHollow
                          ? ({ ["--letter-color" as string]: color } as React.CSSProperties)
                          : { color }
                      }
                      className={isHollow ? "rainbow-3d-hollow-letter" : "rainbow-3d-letter"}
                    >
                      {char}
                    </span>
                  );
                })}
              </span>
              {wordIdx < wordsArr.length - 1 ? " " : null}
            </React.Fragment>
          ))}
        </span>
      ))}
    </Tag>
  );
}
