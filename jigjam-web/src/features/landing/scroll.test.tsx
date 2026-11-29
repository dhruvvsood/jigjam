import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Nav } from "./Nav";
import { BackToTop } from "./BackToTop";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));

function scrollTo(y: number) {
  act(() => {
    Object.defineProperty(window, "scrollY", { value: y, configurable: true });
    window.dispatchEvent(new Event("scroll"));
  });
}

beforeEach(() => {
  vi.spyOn(window, "requestAnimationFrame").mockImplementation((cb) => {
    cb(0);
    return 0; // ran synchronously, so nothing is pending
  });
  scrollTo(0);
});
afterEach(() => vi.restoreAllMocks());

describe("Nav", () => {
  it("is full size at the top and shrinks into a pill as soon as you scroll", () => {
    render(<Nav />);
    const header = screen.getByRole("banner");
    expect(header).toHaveAttribute("data-scrolled", "false");
    scrollTo(40);
    expect(header).toHaveAttribute("data-scrolled", "true");
    scrollTo(0);
    expect(header).toHaveAttribute("data-scrolled", "false");
  });
});

describe("BackToTop", () => {
  it("stays hidden near the top and appears once the hero is out of view", () => {
    Object.defineProperty(window, "innerHeight", { value: 800, configurable: true });
    render(<BackToTop />);
    const btn = document.querySelector<HTMLButtonElement>('button[aria-label="Back to top"]')!;
    expect(btn).toHaveAttribute("aria-hidden", "true");
    expect(btn).toHaveAttribute("tabindex", "-1");
    scrollTo(900);
    expect(btn).not.toHaveAttribute("aria-hidden");
    expect(btn).not.toHaveAttribute("tabindex");
  });

  it("scrolls back to the top when clicked", async () => {
    const spy = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    render(<BackToTop />);
    scrollTo(2000);
    await userEvent.click(screen.getByRole("button", { name: "Back to top" }));
    expect(spy).toHaveBeenCalledWith(expect.objectContaining({ top: 0 }));
  });
});
