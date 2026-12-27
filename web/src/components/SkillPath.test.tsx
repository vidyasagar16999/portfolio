import { fireEvent, render } from "@testing-library/react";
import { expect, test } from "vitest";
import { SkillPath, snake } from "@/components/SkillPath";
import { skills } from "@/data/skills";

test("the line goes right, turns, comes back left, turns, and goes right again", () => {
  const cells = snake(9);
  expect(cells.map((cell) => [cell.row, cell.column])).toEqual([
    [1, 1], [1, 2], [1, 3],
    [2, 3], [2, 2], [2, 1],
    [3, 1], [3, 2], [3, 3],
  ]);
  expect(cells.map((cell) => cell.link)).toEqual([
    "right", "right", "turn-right",
    "left", "left", "turn-left",
    "right", "right", "none",
  ]);
});

test("a line that does not fill the last row still stays in three rows", () => {
  for (const count of [22, 24, 25, 26]) {
    const cells = snake(count);
    expect(cells).toHaveLength(count);
    expect(Math.max(...cells.map((cell) => cell.row))).toBe(3);
    expect(cells.at(-1)!.link).toBe("none");
  }
});

test("an open skill closes with a click elsewhere or with Escape", () => {
  const { container } = render(<SkillPath skills={skills} />);
  const [box] = container.querySelectorAll("details");
  box.open = true;
  fireEvent.pointerDown(box.querySelector("p")!);
  expect(box.open).toBe(true);
  fireEvent.pointerDown(document.body);
  expect(box.open).toBe(false);
  box.open = true;
  fireEvent.keyDown(document.body, { key: "Escape" });
  expect(box.open).toBe(false);
});

test("the light reaches the stops in order", () => {
  const { container } = render(<SkillPath skills={skills} />);
  const order = [...container.querySelectorAll<HTMLElement>(".path-stop")].map((stop) =>
    stop.style.getPropertyValue("--step"),
  );
  expect(order).toEqual(order.map((_, index) => String(index)));
});
