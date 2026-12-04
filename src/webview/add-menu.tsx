import { useState } from "react";

export type CreationMode = "skill" | "rule";

interface AddMenuProps {
  onChoose: (mode: CreationMode) => void;
}

export const ADD_BUTTON_LABEL = "Añadir +";
export const ADD_SKILL_OPTION_LABEL = "Skill";
export const ADD_RULE_OPTION_LABEL = "Regla";

const MENU_BUTTON_CLASS =
  "inline-flex cursor-pointer items-center rounded-md px-1.5 py-1 text-xs font-medium hover:bg-(--vscode-toolbar-hoverBackground,#ffffff14) focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-(--vscode-focusBorder,#007fd4)";

export function AddMenu({ onChoose }: AddMenuProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        className={MENU_BUTTON_CLASS}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ADD_BUTTON_LABEL}
        onClick={() => setOpen((isOpen) => !isOpen)}
      >
        {ADD_BUTTON_LABEL}
      </button>
      {open ? (
        <ul
          role="listbox"
          aria-label={ADD_BUTTON_LABEL}
          className="absolute top-full right-0 z-10 mt-1 min-w-full overflow-hidden rounded-md border border-(--vscode-sideBarSectionHeader-border,#3c3c3c) bg-(--vscode-sideBar-background,#252526) p-1"
        >
          <li
            role="option"
            aria-selected={false}
            className="cursor-pointer rounded-sm px-2 py-1 text-sm"
            onClick={() => {
              setOpen(false);
              onChoose("skill");
            }}
          >
            {ADD_SKILL_OPTION_LABEL}
          </li>
          <li
            role="option"
            aria-selected={false}
            className="cursor-pointer rounded-sm px-2 py-1 text-sm"
            onClick={() => {
              setOpen(false);
              onChoose("rule");
            }}
          >
            {ADD_RULE_OPTION_LABEL}
          </li>
        </ul>
      ) : null}
    </div>
  );
}
