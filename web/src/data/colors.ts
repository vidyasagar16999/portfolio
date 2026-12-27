import type { Project } from "./skills";

// One colour per job, business or project, used everywhere on the site.
export const colors = {
  cognizant: "#5b96ff",
  closed: "#5a6170",
  miles: "#b9c0cb",
  cafe: "#ff8f45",
  scalibo: "#3ddc97",
  website: "#e8489a",
  study: "#8b93a1",
} as const;

export const projectColor: Record<Project, string> = {
  Cognizant: colors.cognizant,
  Scalibo: colors.scalibo,
  "Miles Unfold": colors.miles,
  "This website": colors.website,
};
