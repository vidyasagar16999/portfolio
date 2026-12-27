import { act, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import { MainNav } from "@/components/MainNav";

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));
afterEach(() => vi.unstubAllGlobals());

test("marks the section that is on screen, and only that one", () => {
  let report: (entries: { target: Element; isIntersecting: boolean }[]) => void = () => {};
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(callback: typeof report) {
        report = callback;
      }
      observe() {}
      disconnect() {}
    },
  );
  render(
    <>
      <MainNav
        links={[
          { label: "Journey", id: "journey" },
          { label: "Skills", id: "skills" },
        ]}
      />
      <section id="journey" />
      <section id="skills" />
    </>,
  );
  const current = () =>
    screen.getAllByRole("link").filter((l) => l.getAttribute("aria-current")).map((l) => l.textContent);
  const section = (id: string) => document.getElementById(id)!;

  expect(current()).toEqual([]);
  act(() => report([{ target: section("journey"), isIntersecting: true }]));
  expect(current()).toEqual(["Journey"]);
  act(() =>
    report([
      { target: section("skills"), isIntersecting: true },
      { target: section("journey"), isIntersecting: false },
    ]),
  );
  expect(current()).toEqual(["Skills"]);
  act(() => report([{ target: section("skills"), isIntersecting: false }]));
  expect(current()).toEqual([]);
});

test("the last section is marked at the very end of the page", () => {
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      observe() {}
      disconnect() {}
    },
  );
  const page = vi.spyOn(document.documentElement, "scrollHeight", "get").mockReturnValue(5000);
  render(
    <MainNav
      links={[
        { label: "Skills", id: "skills" },
        { label: "Contact", id: "contact" },
      ]}
    />,
  );
  const scrollTo = (y: number) => {
    vi.stubGlobal("scrollY", y);
    act(() => void window.dispatchEvent(new Event("scroll")));
  };
  const contact = screen.getByRole("link", { name: "Contact" });
  scrollTo(1000);
  expect(contact.getAttribute("aria-current")).toBeNull();
  scrollTo(5000 - window.innerHeight);
  expect(contact.getAttribute("aria-current")).toBe("location");
  scrollTo(1000);
  expect(contact.getAttribute("aria-current")).toBeNull();
  page.mockRestore();
});
