import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import HomePage from "@/app/page";
import { profile } from "@/data/profile";

test("the home page shows the owner and has the place the menu jumps to", () => {
  const { container } = render(<HomePage />);
  expect(screen.getByRole("heading", { level: 1, name: profile.name })).toBeTruthy();
  expect(container.querySelector("#skills")).toBeTruthy();
});
