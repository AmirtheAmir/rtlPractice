import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CarSearch from "@/components/organisms/CarSearch";
import { mockCars } from "@/mocks/cars";


jest.mock("@/app/actions", () => ({
  findCars: jest.fn(async (text: string) =>
    mockCars.filter((car) => car.name === text || car.brand === text),
  ),
}));

describe("CarSearch heading", () => {
  it("shows the searched car name in the heading", async () => {
    const car = mockCars[0];
    render(<CarSearch />);

    await userEvent.type(screen.getByRole("textbox"), car.name);
    await userEvent.click(screen.getByRole("button", { name: "Search" }));

    expect(
      await screen.findByRole("heading", { name: `Car Search = ${car.name}` }),
    ).toBeInTheDocument();
  });

  it("keeps the heading unchanged when no car matches", async () => {
    render(<CarSearch />);

    await userEvent.type(screen.getByRole("textbox"), "not-a-real-car");
    await userEvent.click(screen.getByRole("button", { name: "Search" }));

    // wait until the search has finished
    expect(
      await screen.findByText(/there is no car in the db/i),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Car Search" }),
    ).toBeInTheDocument();
  });
});