import { describe, it, expect } from "vitest";
import { createElement } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { findCars } from "@/app/actions";
import CarSearch from "@/components/organisms/CarSearch";

describe("Search button", () => {
  it("fetches the car that matches the input text when clicked", async () => {
    // createElement instead of <CarSearch />, because this is a .ts file
    render(createElement(CarSearch));

    // nothing is shown before the click
    await userEvent.type(screen.getByRole("textbox"), "Civic");
    expect(screen.queryByText("Honda")).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "Search" }));

    // findByText waits for the data to come back
    expect(await screen.findByText("Honda")).toBeInTheDocument();
    expect(screen.getByText("220 km/h")).toBeInTheDocument();
    // cars that don't match the text are not shown
    expect(screen.queryByText("Ford")).not.toBeInTheDocument();
  });
});

describe("update text", () => {
  it("updates the text when typing in the input field", async () => {
    render(createElement(CarSearch));

    const input = screen.getByRole("textbox");
    await userEvent.type(input, "Civic");
    expect(input).toHaveValue("Civic");
  });
});

describe("findCars", () => {
  it("returns an empty array when the input is empty", async () => {
    expect(await findCars("")).toEqual([]);
  });

  // This test is meant to fail: "Civic" is in the db, so the array is not empty
  //   it("returns an empty array when searching for Civic", async () => {
  //     expect(await findCars("Civic")).toEqual([]);
  //   });
});
