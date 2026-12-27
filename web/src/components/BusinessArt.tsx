import type { Art } from "@/data/journey";

const route = "M14 96 C 50 20, 92 26, 112 66 S 176 118, 206 62 S 262 14, 292 38";

function Route() {
  return (
    <>
      <path d={route} strokeDasharray="1 9" strokeWidth="3" />
      <circle cx="14" cy="96" r="6" fill="currentColor" stroke="none" />
      <circle cx="112" cy="66" r="5" className="art-solid" />
      <circle cx="206" cy="62" r="5" className="art-solid" />
      <path d="M292 38 V8 L312 15 L292 22" fill="currentColor" />
      <circle r="8" className="art-traveller" style={{ offsetPath: `path("${route}")` }} />
    </>
  );
}

function Cup() {
  return (
    <>
      <path d="M28 58 H104 V78 A26 26 0 0 1 78 104 H54 A26 26 0 0 1 28 78 Z" fill="currentColor" />
      <path d="M104 65 H112 A12 12 0 0 1 112 89 H102" strokeWidth="6" />
      <path d="M14 114 H118" strokeWidth="5" />
      {[48, 66, 84].map((x) => (
        <path
          key={x}
          d={`M${x} 46 c -9 -9, 9 -15, 0 -25 s 5 -11, 0 -16`}
          strokeWidth="4"
          className="art-steam"
        />
      ))}
    </>
  );
}

// Looks like a QR code, but it is only a drawing and does not lead anywhere.
const cells = [
  "0000101100000",
  "0000010100000",
  "0000110100000",
  "0000011000000",
  "1011010110101",
  "0110101101100",
  "1101011010011",
  "0000101101011",
  "0000011010110",
  "0000110111001",
  "0000101001101",
];

function Code() {
  return (
    <>
      {[
        [4, 8],
        [102, 8],
        [4, 80],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect x={x + 2.5} y={y + 2.5} width="27" height="27" strokeWidth="5" />
          <rect x={x + 11} y={y + 11} width="10" height="10" fill="currentColor" stroke="none" />
        </g>
      ))}
      {cells.flatMap((row, y) =>
        [...row].map(
          (cell, x) =>
            cell === "1" && (
              <rect
                key={`${x}-${y}`}
                x={4 + x * 10}
                y={6 + y * 10}
                width="8.5"
                height="8.5"
                fill="currentColor"
                stroke="none"
              />
            ),
        ),
      )}
      <path d="M0 4 H138" strokeWidth="4" className="art-scan" />
    </>
  );
}

const drawings = {
  route: { Drawing: Route, width: 320, size: "w-24 sm:w-32 lg:w-24 xl:w-32" },
  cup: { Drawing: Cup, width: 124, size: "w-16" },
  code: { Drawing: Code, width: 140, size: "w-18" },
};

export function BusinessArt({ art }: { art: Art }) {
  const { Drawing, width, size } = drawings[art];
  return (
    <svg
      aria-hidden="true"
      data-art={art}
      viewBox={`0 0 ${width} 120`}
      className={`panel-art shrink-0 overflow-visible ${size}`}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <Drawing />
    </svg>
  );
}
