import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MessageIcon } from "./message-icon";

describe("MessageIcon", () => {
  it("renders a decorative 16px svg", () => {
    const { container } = render(<MessageIcon />);

    const svg = container.querySelector("svg");
    expect(svg).toHaveAttribute("aria-hidden", "true");
    expect(svg).toHaveAttribute("width", "16");
    expect(svg).toHaveAttribute("height", "16");
  });
});
