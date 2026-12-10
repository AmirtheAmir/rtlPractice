import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { findCars } from "@/app/actions";
import { mockCars } from "@/mocks/cars";
import CarSearch from "./CarSearch";

// Replace the real findCars with one that searches the mock data
vi.mock("@/app/actions", async () => {
  const { mockCars } = await import("@/mocks/cars");

  return {
    findCars: vi.fn(async (text: string) =>
      mockCars.filter((car) => car.name === text),
    ),
  };
});

describe("CarSearch", () => {
  it("shows all the info of the car whose name was entered", async () => {
    const car = mockCars[0];
    render(<CarSearch />);

    await userEvent.type(screen.getByRole("textbox"), car.name);
    await userEvent.click(screen.getByRole("button", { name: "Search" }));

    expect(findCars).toHaveBeenCalledWith(car.name);
    expect(await screen.findByText(car.name)).toBeInTheDocument();
    expect(screen.getByText(car.brand)).toBeInTheDocument();
    expect(screen.getByText(car.speed)).toBeInTheDocument();
    expect(screen.getByText(car.gearbox)).toBeInTheDocument();
    expect(screen.getByText(car.color)).toBeInTheDocument();
    expect(screen.getByText(car.weight)).toBeInTheDocument();
  });
});
