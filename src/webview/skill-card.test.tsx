import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import type { CatalogItem } from "../shared/index.js";
import { SkillCard } from "./skill-card";

function buildSkill(overrides: Partial<CatalogItem> = {}): CatalogItem {
  return {
    id: ".cursor/skills/demo/SKILL.md",
    kind: "skill",
    path: "/tmp/.cursor/skills/demo/SKILL.md",
    enabled: true,
    title: "demo-skill",
    description: "Demo description",
    characterCount: 1024,
    ...overrides,
  };
}

function skillCardDefaults() {
  return {
    defaultMessage: undefined,
    onLaunchSkill: vi.fn(),
    onSaveSkillMessage: vi.fn(),
  };
}

describe("SkillCard", () => {
  it("shows name and enabled switch with description available for hover reveal", () => {
    render(
      <SkillCard
        {...skillCardDefaults()}
        item={buildSkill()}
        onToggleEnabled={vi.fn()}
        onOpenItem={vi.fn()}
      />,
    );

    expect(screen.getByRole("article", { name: "demo-skill" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "demo-skill" })).toBeInTheDocument();
    const kindIcon = screen.getByRole("article").querySelector("header svg.text-teal-400");
    expect(kindIcon).not.toBeNull();
    expect(kindIcon?.compareDocumentPosition(screen.getByRole("heading"))).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
    expect(screen.getByRole("switch", { name: "Auto" })).toHaveAttribute("aria-checked", "true");
    expect(screen.getByText("Demo description")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Editar Skill" })).toBeInTheDocument();
  });

  it("shows invocation size under description inside the hover reveal", () => {
    const { container } = render(
      <SkillCard
        {...skillCardDefaults()}
        item={buildSkill({ characterCount: 1024 })}
        onToggleEnabled={vi.fn()}
        onOpenItem={vi.fn()}
      />,
    );

    const sizeLine = screen.getByText("1.024 caracteres (~366 tokens)");
    expect(sizeLine).toHaveClass("text-blue-500");
    const reveal = container.querySelector(".group-hover\\:max-h-56");
    expect(reveal).not.toBeNull();
    expect(reveal).toContainElement(sizeLine);
    const header = screen.getByRole("article").querySelector("header");
    expect(header).not.toContainElement(sizeLine);
  });

  it("shows zero size when characterCount is 0", () => {
    render(
      <SkillCard
        {...skillCardDefaults()}
        item={buildSkill({ characterCount: 0 })}
        onToggleEnabled={vi.fn()}
        onOpenItem={vi.fn()}
      />,
    );

    expect(screen.getByText("0 caracteres (~0 tokens)")).toBeInTheDocument();
  });

  it("treats omitted characterCount as zero in the size line", () => {
    const { characterCount, ...skillWithoutCount } = buildSkill();
    void characterCount;
    render(
      <SkillCard
        {...skillCardDefaults()}
        item={skillWithoutCount}
        onToggleEnabled={vi.fn()}
        onOpenItem={vi.fn()}
      />,
    );

    expect(screen.getByText("0 caracteres (~0 tokens)")).toBeInTheDocument();
  });

  it("shows muted version to the right of the name when present", () => {
    render(
      <SkillCard
        {...skillCardDefaults()}
        item={buildSkill({ version: "1.0.0" })}
        onToggleEnabled={vi.fn()}
        onOpenItem={vi.fn()}
      />,
    );

    expect(screen.getByText("1.0.0")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "demo-skill" })).toBeInTheDocument();
  });

  it("does not reserve space for version when absent", () => {
    render(
      <SkillCard
        {...skillCardDefaults()}
        item={buildSkill()}
        onToggleEnabled={vi.fn()}
        onOpenItem={vi.fn()}
      />,
    );

    const heading = screen.getByRole("heading", { name: "demo-skill" });
    expect(heading.nextElementSibling).toBeNull();
    expect(screen.queryByText("1.0.0")).not.toBeInTheDocument();
  });

  it("shows disabled state and missing description fallback", () => {
    const { description, ...skillWithoutDescription } = buildSkill({ enabled: false });
    void description;
    render(
      <SkillCard
        {...skillCardDefaults()}
        item={skillWithoutDescription}
        onToggleEnabled={vi.fn()}
        onOpenItem={vi.fn()}
      />,
    );

    expect(screen.getByText("Sin descripción")).toBeInTheDocument();
    expect(screen.getByRole("switch", { name: "Manual" })).toHaveAttribute("aria-checked", "false");
  });

  it("falls back to id when title is missing", () => {
    const { title, ...skillWithoutTitle } = buildSkill();
    void title;
    render(
      <SkillCard
        {...skillCardDefaults()}
        item={skillWithoutTitle}
        onToggleEnabled={vi.fn()}
        onOpenItem={vi.fn()}
      />,
    );

    expect(
      screen.getByRole("article", { name: ".cursor/skills/demo/SKILL.md" }),
    ).toBeInTheDocument();
  });

  it("requests the target enabled state when the switch is activated", () => {
    const onToggleEnabled = vi.fn();
    const skill = buildSkill({ enabled: true });
    render(
      <SkillCard
        {...skillCardDefaults()}
        item={skill}
        onToggleEnabled={onToggleEnabled}
        onOpenItem={vi.fn()}
      />,
    );

    fireEvent.click(screen.getByRole("switch", { name: "Auto" }));

    expect(onToggleEnabled).toHaveBeenCalledWith(skill, false);
  });

  it("requests open when Editar is activated", () => {
    const onOpenItem = vi.fn();
    const skill = buildSkill();
    render(
      <SkillCard
        {...skillCardDefaults()}
        item={skill}
        onToggleEnabled={vi.fn()}
        onOpenItem={onOpenItem}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Editar Skill" }));

    expect(onOpenItem).toHaveBeenCalledWith(skill);
  });

  it("stacks the controls on the right as Auto, Editar Skill, Editar msg, Enviar al chat", () => {
    render(
      <SkillCard
        {...skillCardDefaults()}
        item={buildSkill()}
        onToggleEnabled={vi.fn()}
        onOpenItem={vi.fn()}
      />,
    );

    const editSkill = screen.getByRole("button", { name: "Editar Skill" });
    const editMessage = screen.getByRole("button", { name: "Editar msg" });
    const sendToChat = screen.getByRole("button", { name: "Enviar al chat" });
    const enabledSwitch = screen.getByRole("switch", { name: "Auto" });

    expect(screen.getAllByRole("button").map((button) => button.textContent)).toEqual([
      "Editar Skill",
      "Editar msg",
      "Enviar al chat",
    ]);
    expect(editSkill.parentElement).toBe(editMessage.parentElement);
    expect(editSkill.parentElement).toHaveClass("flex-col");
    expect(enabledSwitch.compareDocumentPosition(editSkill)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
    expect(editSkill.compareDocumentPosition(editMessage)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
    expect(editMessage.compareDocumentPosition(sendToChat)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
  });

  it("requests the launch with the visible skill name", () => {
    const onLaunchSkill = vi.fn();
    render(
      <SkillCard
        {...skillCardDefaults()}
        item={buildSkill()}
        onLaunchSkill={onLaunchSkill}
        onToggleEnabled={vi.fn()}
        onOpenItem={vi.fn()}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Enviar al chat" }));

    expect(onLaunchSkill).toHaveBeenCalledWith("demo-skill");
  });

  it("opens the popover with the current message and keeps it outside the clipped reveal", () => {
    const { container } = render(
      <SkillCard
        {...skillCardDefaults()}
        item={buildSkill()}
        defaultMessage="con el nombre Andoni"
        onToggleEnabled={vi.fn()}
        onOpenItem={vi.fn()}
      />,
    );
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Editar msg" }));

    const dialog = screen.getByRole("dialog");
    expect(screen.getByLabelText("Mensaje por defecto")).toHaveValue("con el nombre Andoni");
    expect(screen.getByRole("article")).toContainElement(dialog);
    expect(container.querySelector(".overflow-hidden")).not.toContainElement(dialog);
  });

  it("opens the popover empty when the skill has no message", () => {
    render(
      <SkillCard
        {...skillCardDefaults()}
        item={buildSkill()}
        onToggleEnabled={vi.fn()}
        onOpenItem={vi.fn()}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Editar msg" }));

    expect(screen.getByLabelText("Mensaje por defecto")).toHaveValue("");
  });

  it("saves the message with the skill name, closes the popover and returns focus", () => {
    const onSaveSkillMessage = vi.fn();
    render(
      <SkillCard
        {...skillCardDefaults()}
        item={buildSkill()}
        onSaveSkillMessage={onSaveSkillMessage}
        onToggleEnabled={vi.fn()}
        onOpenItem={vi.fn()}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Editar msg" }));

    fireEvent.change(screen.getByLabelText("Mensaje por defecto"), {
      target: { value: "Por favor lanza [skill]" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Guardar" }));

    expect(onSaveSkillMessage).toHaveBeenCalledWith("demo-skill", "Por favor lanza [skill]");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Editar msg" })).toHaveFocus();
  });

  it("closes the popover without saving on Escape and returns focus to the button", () => {
    const onSaveSkillMessage = vi.fn();
    render(
      <SkillCard
        {...skillCardDefaults()}
        item={buildSkill()}
        onSaveSkillMessage={onSaveSkillMessage}
        onToggleEnabled={vi.fn()}
        onOpenItem={vi.fn()}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Editar msg" }));
    expect(screen.getByLabelText("Mensaje por defecto")).toHaveFocus();

    fireEvent.keyDown(screen.getByLabelText("Mensaje por defecto"), { key: "Escape" });

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(onSaveSkillMessage).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Editar msg" })).toHaveFocus();
  });

  it("toggles the popover closed when Editar msg is activated again", () => {
    render(
      <SkillCard
        {...skillCardDefaults()}
        item={buildSkill()}
        onToggleEnabled={vi.fn()}
        onOpenItem={vi.fn()}
      />,
    );
    const button = screen.getByRole("button", { name: "Editar msg" });

    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(button);

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(button).toHaveAttribute("aria-expanded", "false");
  });
});
