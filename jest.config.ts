import nextJest from "next/jest.js";

const createJestConfig = nextJest({ dir: "./" });

export default createJestConfig({
  testEnvironment: "jsdom",
  testMatch: ["<rootDir>/src/test/**/*.test.{ts,tsx}"], // run only these
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"], // adds toBeInTheDocument
  moduleNameMapper: { "^@/(.*)$": "<rootDir>/src/$1" }, // lets Jest read "@/..." imports
});
