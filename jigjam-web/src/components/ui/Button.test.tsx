import { render, screen } from "@testing-library/react";
import { Button } from "./Button";

describe("Button", () => {
  it("renders a link when given an href", () => {
    render(<Button href="/new">Start a table</Button>);
    expect(screen.getByRole("link", { name: "Start a table" })).toHaveAttribute("href", "/new");
  });

  it("renders a button when there is no href", () => {
    render(<Button variant="secondary">Join with a code</Button>);
    expect(screen.getByRole("button", { name: "Join with a code" })).toBeInTheDocument();
  });

  it("uses the terracotta fill for the primary variant", () => {
    render(<Button variant="primary">Go</Button>);
    expect(screen.getByRole("button", { name: "Go" })).toHaveClass("bg-terracotta");
  });
});
