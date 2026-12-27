import { colors } from "./colors";

export type Art = "route" | "cup" | "code";

export type JourneyItem = {
  id: string;
  period: string;
  title: string;
  place?: string;
  text?: string;
  closed?: boolean;
  art?: Art;
  color: string;
  // The bar on the timeline. 2021.5 is the middle of 2021. No end means it still runs.
  bar?: { label: string; role: string; start: number; end?: number };
};

export type Track = { title: string; layout: "steps" | "panels"; items: JourneyItem[] };

export const journey: Track[] = [
  {
    title: "Career",
    layout: "steps",
    items: [
      {
        id: "btech",
        period: "Completed 2021",
        title: "B.Tech, Computer Science and Engineering",
        place: "Lovely Professional University",
        color: colors.study,
      },
      {
        id: "intern",
        period: "Final year, 6 months",
        title: "Intern",
        place: "Cognizant",
        color: colors.cognizant,
      },
      {
        id: "trainee",
        period: "Full time from 2021",
        title: "Programmer Analyst Trainee",
        place: "Cognizant",
        color: colors.cognizant,
      },
      {
        id: "analyst",
        period: "Promoted",
        title: "Programmer Analyst",
        place: "Cognizant",
        color: colors.cognizant,
      },
      {
        id: "cognizant",
        period: "Now",
        title: "Software Engineer",
        place: "Cognizant",
        color: colors.cognizant,
        bar: { label: "Cognizant", role: "Software Engineer", start: 2021 },
      },
    ],
  },
  {
    title: "My businesses",
    layout: "panels",
    items: [
      {
        id: "miles-unfold",
        period: "2023 to 2024",
        title: "Miles Unfold Adventures",
        art: "route",
        text: "My first business. We planned educational trips for schools.",
        closed: true,
        color: colors.closed,
        bar: { label: "Miles Unfold", role: "Founder", start: 2023, end: 2025 },
      },
      {
        id: "cafe",
        period: "February 2025 to now",
        title: "Vejooz Cafe",
        art: "cup",
        text: "I did the complete setup and I manage the operations.",
        color: colors.cafe,
        bar: { label: "Vejooz Cafe", role: "Founder", start: 2025 + 1 / 12 },
      },
      {
        id: "scalibo",
        period: "April 2026 to now",
        title: "Scalibo",
        art: "code",
        text: "My software business. It helps medium-sized businesses gain more customers. I built it on my own.",
        color: colors.scalibo,
        bar: { label: "Scalibo", role: "Founder", start: 2026 + 3 / 12 },
      },
    ],
  },
];

const now = new Date();
export const today = now.getFullYear() + now.getMonth() / 12 + now.getDate() / 366;
export const axis = { from: 2021, to: now.getFullYear() + 1 };

// Rounded down, so the site never claims more than is true.
export function duration(start: number, current: number): string {
  const months = Math.max(1, Math.floor((current - start) * 12 + 1e-6));
  const years = Math.floor(months / 12);
  if (years > 0) return `${years}+ ${years === 1 ? "year" : "years"}`;
  return `${months} ${months === 1 ? "month" : "months"}`;
}

// Where a bar sits on the chart, in percent.
export function barPosition(
  bar: { start: number; end?: number },
  chart: { from: number; to: number },
  current: number,
) {
  const percent = (years: number) => (years / (chart.to - chart.from)) * 100;
  return {
    left: percent(bar.start - chart.from),
    width: percent((bar.end ?? current) - bar.start),
  };
}
