import { sum } from "./sum"
import {test, expect} from "@jest/globals"

test("add 1 + 2 to equal to 3", () => {
  expect(sum(1,2)).toBe(3)
  })