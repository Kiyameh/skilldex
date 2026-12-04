import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LaunchButton } from "./launch-button";

describe("LaunchButton", () => {
  it("is a focusable button named Enviar al chat that calls onClick", () => {
    const onClick = vi.fn();
    render(<LaunchButton onClick={onClick} />);

    const button = screen.getByRole("button", { name: "Enviar al chat" });
    expect(button).toHaveAttribute("type", "button");
    expect(button).not.toHaveAttribute("tabindex", "-1");

    fireEvent.click(button);

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("uses the primary button style", () => {
    render(<LaunchButton onClick={vi.fn()} />);

    expect(screen.getByRole("button", { name: "Enviar al chat" }).className).toContain(
      "bg-(--vscode-button-background,#0e639c)",
    );
  });
});
