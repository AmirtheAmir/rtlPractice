import { describe, it, expect } from "vitest";
import { createElement } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CarSearch from "@/components/organisms/CarSearch";

const message = "There is no car in the db with that name or brand.";

describe("Empty input", () => {
  it("shows the 'no car' message when searching with an empty input", async () => {
    // createElement instead of <CarSearch />, because this is a .ts file
    render(createElement(CarSearch));

    expect(screen.getByRole("textbox")).toHaveValue("");
    // the message is not shown before searching
    expect(screen.queryByText(message)).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "Search" }));

    // findByText waits for the search to finish
    expect(await screen.findByText(message)).toBeInTheDocument();
  });
});
