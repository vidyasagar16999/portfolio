import { expect, test } from "vitest";
import { isDraft, parseProfile, profile } from "./profile";

const link = { label: "GitHub", href: "https://github.com/x" };
const person = { name: "Test Person", intro: "Hi", links: [link] };

test("a link that would not work is refused and names the file", () => {
  for (const href of ["", "github.com/x", "javascript:alert(1)"]) {
    const wrong = { ...person, links: [{ ...link, href }] };
    expect(() => parseProfile(wrong)).toThrow(/profile\.ts[\s\S]*href/);
  }
});

test("web, email and phone links are accepted", () => {
  const links = [
    link,
    { label: "Email", href: "mailto:someone@example.com", text: "someone@example.com" },
    { label: "Mobile", href: "tel:+910000000000", text: "+91 00000 00000" },
  ];
  expect(parseProfile({ ...person, links }).links).toHaveLength(3);
});

test("an empty name or link label is refused", () => {
  expect(() => parseProfile({ ...person, name: " " })).toThrow(/profile\.ts[\s\S]*name/);
  expect(() => parseProfile({ ...person, links: [{ ...link, label: "" }] })).toThrow(/label/);
});

test("the site is a draft until both the name and a link are real", () => {
  expect(isDraft({ ...person, name: "Your Name" })).toBe(true);
  expect(isDraft({ ...person, links: [] })).toBe(true);
  expect(isDraft(person)).toBe(false);
});

test("the owner's details are valid", () => {
  expect(parseProfile(profile)).toEqual(profile);
});
