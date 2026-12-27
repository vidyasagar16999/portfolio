import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { Home } from "@/components/Home";
import { SkillPath } from "@/components/SkillPath";
import { profile } from "@/data/profile";
import { skills } from "@/data/skills";

const ready = {
  name: "Test Person",
  intro: "Hi",
  links: [{ label: "GitHub", href: "https://github.com/x" }],
};

const steps = () => screen.getAllByRole("listitem").map((li) => li.textContent ?? "");

test("the path starts at full stack developer and ends at forward deployed engineer", () => {
  render(<SkillPath skills={skills} />);
  const ends = screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent);
  expect(ends).toEqual(["Full stack developer", "Forward deployed engineer Next step"]);
  expect(steps()[0]).toContain("Full stack developer");
  expect(steps()[1]).toMatch(/^Angular.*Cognizant$/);
  expect(steps()[2]).toMatch(/^Java.*Cognizant$/);
  expect(steps().at(-1)).toContain("Forward deployed engineer");
});

test("each step is one skill, with its proof and project", () => {
  render(<SkillPath skills={skills} />);
  expect(steps()).toHaveLength(skills.length + 2);
  for (const skill of skills) {
    const step = steps().filter((text) => text.includes(skill.name));
    expect(step).toHaveLength(1);
    expect(step[0]).toContain(skill.proof);
    for (const project of skill.projects) expect(step[0]).toContain(project);
  }
});

test("a step shows only its name until it is selected, and one opens at a time", () => {
  const { container } = render(<SkillPath skills={skills} />);
  const boxes = [...container.querySelectorAll("details")];
  expect(boxes).toHaveLength(skills.length);
  boxes.forEach((box, index) => {
    expect(box.open).toBe(false);
    expect(box.querySelector("summary")!.textContent).toBe(skills[index].name);
    // Boxes that share a name close each other.
    expect(box.getAttribute("name")).toBe("skill");
  });
});

test("skills have no links to other pages", () => {
  const { container } = render(<SkillPath skills={skills} />);
  expect(container.querySelectorAll("a")).toHaveLength(0);
});

test("placeholder details show a draft notice and no contact section", () => {
  render(<Home person={{ name: "Your Name", intro: "Hi", links: [] }} />);
  expect(screen.getByText(/Draft/)).toBeTruthy();
  expect(screen.queryByRole("heading", { name: "Contact" })).toBeNull();
});

test("real details remove the notice", () => {
  render(<Home person={ready} />);
  expect(screen.queryByText(/Draft/)).toBeNull();
  expect(screen.getByRole("link", { name: /GitHub/ })).toBeTruthy();
});

test("goes straight from the journey to the skills", () => {
  render(<Home person={ready} />);
  const titles = screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent);
  expect(titles).toEqual(["My journey", "Skills I have used", "Contact"]);
});

test("is honest about AI help", () => {
  render(<Home person={ready} />);
  expect(screen.getByText(/built with AI help.*decisions/i)).toBeTruthy();
});

test("contact shows email, mobile and LinkedIn, and only LinkedIn opens a new tab", () => {
  render(<Home person={profile} />);
  const email = screen.getByRole("link", { name: /vidyasagar16999@gmail\.com/ });
  const mobile = screen.getByRole("link", { name: /\+91 9182657905/ });
  const linkedIn = screen.getByRole("link", { name: /LinkedIn.*opens in a new tab/ });
  expect(email.getAttribute("href")).toBe("mailto:vidyasagar16999@gmail.com");
  expect(mobile.getAttribute("href")).toBe("tel:+919182657905");
  expect(linkedIn.getAttribute("target")).toBe("_blank");
  expect(linkedIn.getAttribute("rel")).toBe("noopener noreferrer");
  expect(email.getAttribute("target")).toBeNull();
  expect(mobile.getAttribute("target")).toBeNull();
});

test("the home page has no GitHub links", () => {
  const { container } = render(<Home person={profile} />);
  expect(container.innerHTML).not.toMatch(/github\.com|code is public/i);
});

test("the top goes straight from the introduction to the timeline", () => {
  render(<Home person={ready} />);
  expect(screen.queryByText("Right now")).toBeNull();
});

test("the light reaches the contact details in order", () => {
  const { container } = render(<Home person={profile} />);
  const links = [...container.querySelectorAll<HTMLElement>("#contact .contact-link")];
  expect(links.map((link) => link.style.getPropertyValue("--step"))).toEqual(["0", "1", "2"]);
});
