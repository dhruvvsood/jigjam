import { render, screen } from "@testing-library/react";
import Home from "./page";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));

describe("Landing page", () => {
  beforeEach(() => render(<Home />));

  it.each([
    "Pull up a chair. The puzzle’s already on the table.",
    "From photo to party in under a minute.",
    "See every hand on the table.",
    "Pieces you can almost pick up.",
    "Seven ways to play. Zero ways to get bored.",
    "Cut it your way.",
    "Made for the moments in between.",
    "Good questions, short answers.",
    "The table’s set. Who are you calling?",
  ])("shows the heading “%s”", (title) => {
    expect(screen.getByRole("heading", { name: title })).toBeInTheDocument();
  });

  it("never mentions the old name", () => {
    expect(document.body.textContent).not.toMatch(/piecemeal/i);
  });

  it("offers the 8 v1 piece counts with 100 selected", () => {
    const sizes = screen.getByRole("list", { name: "Piece counts" });
    const items = sizes.querySelectorAll("li");
    expect(items).toHaveLength(8);
    expect(sizes.querySelector('[aria-current="true"]')).toHaveTextContent("100");
  });

  it("links Start a table to the create page", () => {
    const links = screen.getAllByRole("link", { name: /Start a table/ });
    expect(links.length).toBeGreaterThan(0);
    links.forEach((l) => expect(l).toHaveAttribute("href", "/new"));
  });

  it("marks modes that aren't in v1 as coming soon", () => {
    expect(screen.getAllByText("Soon").length).toBe(6 + 4);
  });
});
