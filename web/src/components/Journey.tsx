import type { CSSProperties } from "react";
import { BusinessArt } from "@/components/BusinessArt";
import { duration, today, type JourneyItem, type Track } from "@/data/journey";

function Steps({ items }: { items: JourneyItem[] }) {
  return (
    <ol className="career mt-5 grid gap-5 md:grid-cols-5 md:gap-2">
      {items.map((item, index) => (
        <li
          key={item.id}
          id={item.id}
          className="career-step reveal flex scroll-mt-32 flex-col justify-end"
          style={{ "--bar": item.color, "--level": index / (items.length - 1) } as CSSProperties}
        >
          <p className="text-sm text-muted">{item.period}</p>
          <h4 className="mb-3 mt-0.5 text-lg font-bold leading-tight text-balance md:pr-3">
            {item.title}
          </h4>
          <p className="step-block flex items-end whitespace-nowrap rounded px-3 py-2.5 text-sm font-semibold leading-tight md:whitespace-normal">
            {item.place}
          </p>
        </li>
      ))}
    </ol>
  );
}

function Panels({ items }: { items: JourneyItem[] }) {
  return (
    <ol className="mt-5 grid gap-3 lg:grid-cols-3">
      {items.map((item) => (
        <li key={item.id} className="reveal">
          <div
            id={item.id}
            className={`panel ${item.closed ? "panel-closed" : "panel-live"} flex h-full scroll-mt-32 flex-col rounded p-5`}
            style={
              { "--bar": item.color, "--ink": item.closed ? "#ffffff" : "#0c0d10" } as CSSProperties
            }
          >
            <p className="panel-quiet flex flex-wrap justify-between gap-x-4 text-sm font-medium">
              <span>{item.period}</span>
              {item.bar && <span>{item.closed ? "Closed" : duration(item.bar.start, today)}</span>}
            </p>
            <div className="mt-4 flex items-center justify-between gap-4">
              <div>
                <h4 className="panel-name display text-2xl leading-none lg:text-xl xl:text-2xl text-balance">{item.title}</h4>
                {item.bar && <p className="mt-2 font-semibold">{item.bar.role}</p>}
              </div>
              {item.art && <BusinessArt art={item.art} />}
            </div>
            {item.text && <p className="panel-quiet mt-3 leading-relaxed">{item.text}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}

export function Journey({ tracks }: { tracks: Track[] }) {
  return (
    <div className="mt-6 space-y-14">
      {tracks.map((track) => (
        <section key={track.title} aria-label={track.title}>
          <h3 className="text-lg font-bold">{track.title}</h3>
          {track.layout === "steps" ? (
            <Steps items={track.items} />
          ) : (
            <Panels items={track.items} />
          )}
        </section>
      ))}
    </div>
  );
}
