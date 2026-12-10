import { describe, it, expect } from "vitest";
import { findCars } from "@/app/actions";

describe("findCars", () => {
  it("returns an empty array when the input is empty", async () => {
    expect(await findCars("")).toEqual([]);
  });
});
