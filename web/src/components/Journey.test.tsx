import { render, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { Home } from "@/components/Home";
import { Journey } from "@/components/Journey";
import { Timeline } from "@/components/Timeline";
import { journey } from "@/data/journey";
import { profile } from "@/data/profile";

test("shows career and businesses side by side, each in order", () => {
  render(<Journey tracks={journey} />);
  const titles = (name: string) =>
    within(screen.getByRole("region", { name }))
      .getAllByRole("heading", { level: 4 })
      .map((h) => h.textContent);
  expect(titles("Career")).toEqual([
    "B.Tech, Computer Science and Engineering",
    "Intern",
    "Programmer Analyst Trainee",
    "Programmer Analyst",
    "Software Engineer",
  ]);
  expect(titles("My businesses")).toEqual([
    "Miles Unfold Adventures",
    "Vejooz Cafe",
    "Scalibo",
  ]);
});

test("says plainly that a business was closed", () => {
  render(<Journey tracks={journey} />);
  const item = screen.getByRole("heading", { name: /Miles Unfold/ }).closest("li")!;
  expect(within(item).getByText("Closed")).toBeTruthy();
  expect(within(item).getByText("2023 to 2024")).toBeTruthy();
});

test("the journey comes before the skill map on the home page", () => {
  render(<Home person={profile} />);
  const titles = screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent);
  expect(titles.indexOf("My journey")).toBeGreaterThanOrEqual(0);
  expect(titles.indexOf("My journey")).toBeLessThan(titles.indexOf("Skills I have used"));
});

test("every bar on the timeline leads to its story", () => {
  const { container } = render(
    <>
      <Timeline tracks={journey} />
      <Journey tracks={journey} />
    </>,
  );
  const bars = within(screen.getByRole("navigation", { name: "Timeline" })).getAllByRole("link");
  const names = ["Cognizant", "Miles Unfold", "Vejooz Cafe", "Scalibo"];
  expect(bars).toHaveLength(names.length);
  names.forEach((name, i) => expect(bars[i].textContent).toContain(name));
  for (const bar of bars) {
    expect(container.querySelector(bar.getAttribute("href")!)).toBeTruthy();
  }
});

test("every running bar says how long it has been running", () => {
  render(<Timeline tracks={journey} />);
  for (const name of [/Cognizant/, /Vejooz Cafe/, /Scalibo/]) {
    expect(screen.getByRole("link", { name }).textContent).toMatch(/\d+\+? (year|month)s?$/);
  }
});

test("each business has its own picture, hidden from screen readers", () => {
  render(<Journey tracks={journey} />);
  const pictures = within(screen.getByRole("region", { name: "My businesses" }))
    .getAllByRole("listitem")
    .map((li) => li.querySelector("svg[aria-hidden='true']")?.getAttribute("data-art"));
  expect(pictures).toEqual(["route", "cup", "code"]);
});
