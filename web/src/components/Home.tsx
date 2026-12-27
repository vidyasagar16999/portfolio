import { Fragment, type CSSProperties } from "react";
import { Journey } from "@/components/Journey";
import { SkillPath } from "@/components/SkillPath";
import { Spotlight } from "@/components/Spotlight";
import { Timeline } from "@/components/Timeline";
import { colors } from "@/data/colors";
import { journey } from "@/data/journey";
import { isDraft, type Profile } from "@/data/profile";
import { skills } from "@/data/skills";

const sectionTitle = "section-title display text-2xl sm:text-3xl";

const contactColors = [colors.cognizant, colors.cafe, colors.scalibo];

export function Home({ person }: { person: Profile }) {
  return (
    <>
      {isDraft(person) && (
        <p className="mb-10 rounded border border-line bg-surface px-4 py-3">
          <strong>Draft.</strong> Some details are still missing. Add them in{" "}
          <code>src/data/profile.ts</code>.
        </p>
      )}

      <section className="relative">
        <div aria-hidden className="bar-light" />
        <Spotlight />
        <div className="relative mb-10">
          <h1 className="display text-4xl sm:text-6xl">
            {person.name.split(" ").map((word, i) => (
              <Fragment key={i}>
                {i > 0 && " "}
                <span className="name-word" style={{ animationDelay: `${i * 110}ms` }}>
                  {word}
                </span>
              </Fragment>
            ))}
          </h1>
          <p
            className="rise mt-4 max-w-3xl text-lg leading-relaxed text-balance text-muted"
            style={{ animationDelay: "350ms" }}
          >
            {person.intro}
          </p>
        </div>
        <Timeline tracks={journey} />
      </section>

      <section id="journey" className="mt-20 scroll-mt-24">
        <h2 className={sectionTitle}>My journey</h2>
        <Journey tracks={journey} />
      </section>

      <section id="skills" className="mt-20 scroll-mt-24">
        <h2 className={sectionTitle}>Skills I have used</h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-muted">
          Select a skill to see what I used it for.
        </p>
        <SkillPath skills={skills} />
      </section>

      {person.links.length > 0 && (
        <section id="contact" className="contact relative mt-20 scroll-mt-24">
          <h2 className={sectionTitle}>Contact</h2>
          <ul className="mt-4 flex flex-col gap-x-12 gap-y-1 sm:flex-row sm:flex-wrap">
            {person.links.map((link, index) => {
              const external = link.href.startsWith("https://");
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                    className="contact-link group block w-fit max-w-full py-2"
                    style={{ "--bar": contactColors[index % 3], "--step": index } as CSSProperties}
                  >
                    <span className="flex gap-1.5 text-sm text-muted">
                      {link.label}
                      {external && (
                        <span
                          aria-hidden
                          className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none"
                        >
                          ↗
                        </span>
                      )}
                    </span>{" "}
                    <span className="mt-1 block text-lg font-bold leading-tight break-words">
                      {link.text ?? link.label}
                    </span>
                    {external && <span className="sr-only"> (opens in a new tab)</span>}
                  </a>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <p className="mt-16 border-t border-line pt-5 text-sm leading-relaxed text-muted">
        The code here was built with AI help. The decisions were mine.
      </p>
    </>
  );
}
