import { fireEvent, render, screen } from "@testing-library/react";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";
import { DefaultMessageButton } from "./default-message-button";

describe("DefaultMessageButton", () => {
  it("announces a dialog popup and reflects the expanded state", () => {
    const { rerender } = render(<DefaultMessageButton expanded={false} onClick={vi.fn()} />);

    const button = screen.getByRole("button", { name: "Editar msg" });
    expect(button).toHaveAttribute("aria-haspopup", "dialog");
    expect(button).toHaveAttribute("aria-expanded", "false");

    rerender(<DefaultMessageButton expanded onClick={vi.fn()} />);

    expect(screen.getByRole("button", { name: "Editar msg" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
  });

  it("calls onClick and exposes the button through ref", () => {
    const onClick = vi.fn();
    const ref = createRef<HTMLButtonElement>();
    render(<DefaultMessageButton ref={ref} expanded={false} onClick={onClick} />);

    fireEvent.click(screen.getByRole("button", { name: "Editar msg" }));

    expect(onClick).toHaveBeenCalledTimes(1);
    expect(ref.current).toBe(screen.getByRole("button", { name: "Editar msg" }));
  });
});
