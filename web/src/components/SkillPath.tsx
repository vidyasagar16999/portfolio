import type { CSSProperties } from "react";
import { CloseOutside } from "@/components/CloseOutside";
import { colors, projectColor } from "@/data/colors";
import type { Skill } from "@/data/skills";

const ROWS = 3;

function SkillCard({ skill }: { skill: Skill }) {
  return (
    <details name="skill" className="path-card">
      <summary>
        <h4 className="font-bold leading-tight">{skill.name}</h4>
      </summary>
      <div className="path-more">
        <p className="text-sm leading-snug text-muted">{skill.proof}</p>
        <p className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs font-semibold">
          {skill.projects.map((project) => (
            <span key={project} className="flex items-center gap-1.5">
              <span
                aria-hidden
                className="size-2 rounded-full"
                style={{ background: projectColor[project] }}
              />
              {project}
            </span>
          ))}
        </p>
      </div>
    </details>
  );
}

type Direction = "right" | "left" | "turn-right" | "turn-left" | "none";

// Lays the stops out in three rows: left to right, back right to left, then left to right again.
export function snake(count: number): { row: number; column: number; link: Direction }[] {
  const columns = Math.ceil(count / ROWS);
  return Array.from({ length: count }, (_, index) => {
    const row = Math.floor(index / columns);
    const step = index % columns;
    const back = row % 2 === 1;
    const side = back ? "left" : "right";
    const link = index === count - 1 ? "none" : step === columns - 1 ? (`turn-${side}` as const) : side;
    return { row: row + 1, column: back ? columns - step : step + 1, link };
  });
}

// One line, one skill per step. On wide screens it snakes across the page. On phones and tablets it
// runs straight down.
export function SkillPath({ skills }: { skills: Skill[] }) {
  const cells = snake(skills.length + 2);
  const columns = Math.max(...cells.map((cell) => cell.column));

  const stop = (index: number) => {
    const { row, column, link } = cells[index];
    const edge = column === 1 ? "path-first" : column === columns ? "path-last" : "";
    const done = index / (cells.length - 1);
    return {
      className: `path-stop path-${link} ${edge}`,
      style: {
        "--bar": `color-mix(in oklab, ${colors.scalibo} ${Math.round(done * 100)}%, ${colors.cognizant})`,
        "--row": row,
        "--column": column,
        "--at": done,
        "--step": index,
      } as CSSProperties,
    };
  };
  const first = stop(0);
  const last = stop(cells.length - 1);

  return (
    <CloseOutside>
      <ol className="path-line" style={{ "--columns": columns } as CSSProperties}>
        <li {...first} className={`${first.className} path-end`}>
          <span aria-hidden className="path-link" />
          <h3 className="path-sign path-sign-text">Full stack developer</h3>
        </li>
        {skills.map((skill, index) => {
          const step = stop(index + 1);
          return (
            <li key={skill.slug} {...step} className={`${step.className} path-skill`}>
              <span aria-hidden className="path-link" />
              <SkillCard skill={skill} />
            </li>
          );
        })}
        <li {...last} className={`${last.className} path-end path-next`}>
          <h3 className="path-sign">
            <span className="path-sign-text">Forward deployed engineer</span>{" "}
            <span className="text-sm font-medium">Next step</span>
          </h3>
        </li>
      </ol>
    </CloseOutside>
  );
}
