import { expect, test } from "vitest";
import { barPosition, duration } from "./journey";

const axis = { from: 2021, to: 2027 };

test("a finished item covers only its own years", () => {
  expect(barPosition({ start: 2024, end: 2025.5 }, axis, 2026)).toEqual({ left: 50, width: 25 });
});

test("a running item reaches today, not the end of the chart", () => {
  expect(barPosition({ start: 2024 }, axis, 2025.5)).toEqual({ left: 50, width: 25 });
});

test("duration never claims more time than has passed", () => {
  expect(duration(2021, 2026.98)).toBe("5+ years");
  expect(duration(2025 + 1 / 12, 2026.98)).toBe("1+ year");
  expect(duration(2026 + 3 / 12, 2026.98)).toBe("8 months");
  expect(duration(2026.9, 2027)).toBe("1 month");
});
