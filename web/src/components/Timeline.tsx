import { axis, barPosition, duration, today, type Track } from "@/data/journey";

const years = Array.from({ length: axis.to - axis.from }, (_, i) => axis.from + i);
const NARROW = 20; // percent: below this, some text moves beside the bar

export function Timeline({ tracks }: { tracks: Track[] }) {
  const items = tracks.flatMap((track) => track.items);
  const now = barPosition({ start: today }, axis, today).left;
  return (
    <nav aria-label="Timeline" className="relative pt-8">
      <div aria-hidden className="absolute inset-0 flex">
        {years.map((year) => (
          <span key={year} className="flex-1 border-l border-line pl-1.5 text-xs text-muted sm:pl-2 sm:text-sm">
            {year}
          </span>
        ))}
      </div>
      <ul className="timeline space-y-1.5">
        {items.map(({ id, bar, color, closed }, index) => {
          if (!bar) return null;
          const { left, width } = barPosition(bar, axis, today);
          const narrow = width < NARROW;
          const ink = closed ? "#ffffff" : "#0c0d10";
          return (
            <li key={id} className="relative h-10 sm:h-12">
              <a
                href={`#${id}`}
                className={`timeline-bar group absolute inset-y-0 flex items-center justify-between gap-4 rounded px-3 text-sm font-bold max-[359px]:px-1.5 max-[359px]:text-xs sm:px-4 sm:text-base ${
                  bar.end ? "timeline-closed" : "timeline-live"
                }`}
                style={
                  {
                    left: `${left}%`,
                    width: `${width}%`,
                    "--bar": color,
                    "--ink": ink,
                    "--quarter": `${100 / (((bar.end ?? today) - bar.start) * 4)}%`,
                    "--delay": `${300 + index * 110}ms`,
                  } as React.CSSProperties
                }
              >
                <span
                  className={`whitespace-nowrap ${
                    narrow
                      ? "max-sm:absolute max-sm:right-full max-sm:pr-3 max-sm:text-foreground"
                      : ""
                  }`}
                >
                  {bar.label}
                </span>
                <span
                  className={`hidden whitespace-nowrap text-sm font-medium sm:inline ${
                    narrow ? "absolute right-full pr-3 text-foreground" : ""
                  }`}
                >
                  {closed ? "Closed" : duration(bar.start, today)}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
      <div aria-hidden className="now-line absolute bottom-0 top-0" style={{ left: `${now}%` }}>
        <span className="absolute right-2 top-0 hidden text-sm font-semibold sm:block">Now</span>
      </div>
    </nav>
  );
}
