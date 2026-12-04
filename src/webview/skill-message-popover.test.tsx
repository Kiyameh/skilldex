import { fireEvent, render, screen } from "@testing-library/react";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";
import { SkillMessagePopover } from "./skill-message-popover";

function renderPopover(overrides: { initialMessage?: string } = {}) {
  const onSave = vi.fn();
  const onClose = vi.fn();
  const anchorRef = createRef<HTMLElement>();
  render(
    <div>
      <button ref={anchorRef as React.RefObject<HTMLButtonElement>} type="button">
        anchor
      </button>
      <p>outside</p>
      <SkillMessagePopover
        skillName="git-commit"
        initialMessage={overrides.initialMessage ?? ""}
        anchorRef={anchorRef}
        onSave={onSave}
        onClose={onClose}
      />
    </div>,
  );
  return { onSave, onClose };
}

describe("SkillMessagePopover", () => {
  it("shows the current message and focuses the field when opened", () => {
    renderPopover({ initialMessage: "con el nombre Andoni" });

    const field = screen.getByLabelText("Mensaje por defecto");
    expect(screen.getByRole("dialog", { name: "Mensaje por defecto: git-commit" })).toBeVisible();
    expect(field).toHaveValue("con el nombre Andoni");
    expect(field).toHaveFocus();
  });

  it("starts empty when the skill has no message", () => {
    renderPopover();

    expect(screen.getByLabelText("Mensaje por defecto")).toHaveValue("");
  });

  it("explains the [skill] placeholder", () => {
    renderPopover();

    expect(
      screen.getByText(
        "Añade un mensaje por defecto para el agente. Usa [skill] donde quieras que se introduzca la llamada a la skill",
      ),
    ).toBeInTheDocument();
  });

  it("saves the edited text", () => {
    const { onSave, onClose } = renderPopover();

    fireEvent.change(screen.getByLabelText("Mensaje por defecto"), {
      target: { value: "Por favor lanza [skill]" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Guardar" }));

    expect(onSave).toHaveBeenCalledWith("Por favor lanza [skill]");
    expect(onClose).not.toHaveBeenCalled();
  });

  it("saves when Enter submits the form", () => {
    const { onSave } = renderPopover({ initialMessage: "hola" });

    fireEvent.submit(screen.getByRole("dialog"));

    expect(onSave).toHaveBeenCalledWith("hola");
  });

  it("closes without saving on Cancelar", () => {
    const { onSave, onClose } = renderPopover();

    fireEvent.change(screen.getByLabelText("Mensaje por defecto"), { target: { value: "x" } });
    fireEvent.click(screen.getByRole("button", { name: "Cancelar" }));

    expect(onClose).toHaveBeenCalledTimes(1);
    expect(onSave).not.toHaveBeenCalled();
  });

  it("closes without saving on Escape", () => {
    const { onSave, onClose } = renderPopover();

    fireEvent.keyDown(screen.getByLabelText("Mensaje por defecto"), { key: "Escape" });

    expect(onClose).toHaveBeenCalledTimes(1);
    expect(onSave).not.toHaveBeenCalled();
  });

  it("closes when the pointer goes down outside", () => {
    const { onClose } = renderPopover();

    fireEvent.mouseDown(screen.getByText("outside"));

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("ignores pointer events inside the popover and on its anchor", () => {
    const { onClose } = renderPopover();

    fireEvent.mouseDown(screen.getByLabelText("Mensaje por defecto"));
    fireEvent.mouseDown(screen.getByRole("button", { name: "anchor" }));

    expect(onClose).not.toHaveBeenCalled();
  });
});
