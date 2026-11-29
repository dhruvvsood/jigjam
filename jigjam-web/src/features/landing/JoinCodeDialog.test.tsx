import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { JoinCodeDialog } from "./JoinCodeDialog";

const push = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));

describe("JoinCodeDialog", () => {
  beforeEach(() => push.mockClear());

  async function open() {
    const user = userEvent.setup();
    render(<JoinCodeDialog trigger="button" label="Join with a code" />);
    await user.click(screen.getByRole("button", { name: "Join with a code" }));
    return user;
  }

  it("opens with the code field focused", async () => {
    await open();
    expect(screen.getByLabelText("Table code")).toHaveFocus();
  });

  it("joins a normalised code", async () => {
    const user = await open();
    await user.type(screen.getByLabelText("Table code"), "pq4 82x");
    const join = screen.getByRole("button", { name: "Join" });
    expect(join).toBeEnabled();
    await user.click(join);
    expect(push).toHaveBeenCalledWith("/t/PQ482X");
  });

  it("explains the format and keeps Join disabled for a bad code", async () => {
    const user = await open();
    await user.type(screen.getByLabelText("Table code"), "pq4o2x");
    expect(screen.getByRole("button", { name: "Join" })).toBeDisabled();
    expect(screen.getByText("Codes are 6 letters or numbers, like PQ4-82X")).toBeInTheDocument();
  });

  it("closes on Escape and returns focus to the trigger", async () => {
    const user = await open();
    await user.keyboard("{Escape}");
    expect(screen.queryByLabelText("Table code")).toBeNull();
    expect(screen.getByRole("button", { name: "Join with a code" })).toHaveFocus();
  });
});

describe("JoinCodeDialog while typing", () => {
  it("does not complain about a half-typed valid code", async () => {
    const user = userEvent.setup();
    render(<JoinCodeDialog trigger="button" label="Join with a code" />);
    await user.click(screen.getByRole("button", { name: "Join with a code" }));
    await user.type(screen.getByLabelText("Table code"), "pq4");
    expect(screen.queryByText("Codes are 6 letters or numbers, like PQ4-82X")).toBeNull();
    expect(screen.getByRole("button", { name: "Join" })).toBeDisabled();
  });
});
