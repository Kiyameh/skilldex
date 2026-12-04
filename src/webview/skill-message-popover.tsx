import { useEffect, useId, useRef, useState } from "react";
import type { FormEvent, KeyboardEvent, RefObject } from "react";
import { SKILL_PLACEHOLDER } from "../shared/index.js";
import { CONTROL_BUTTON_CLASS } from "./card-control-classes";

interface SkillMessagePopoverProps {
  skillName: string;
  initialMessage: string;
  anchorRef: RefObject<HTMLElement | null>;
  onSave: (message: string) => void;
  onClose: () => void;
}

const MESSAGE_LABEL = "Mensaje por defecto";
const MESSAGE_HINT = `Añade un mensaje por defecto para el agente. Usa ${SKILL_PLACEHOLDER} donde quieras que se introduzca la llamada a la skill`;
const SAVE_LABEL = "Guardar";
const CANCEL_LABEL = "Cancelar";
const ESCAPE_KEY = "Escape";

export function SkillMessagePopover({
  skillName,
  initialMessage,
  anchorRef,
  onSave,
  onClose,
}: SkillMessagePopoverProps) {
  const [message, setMessage] = useState(initialMessage);
  const popoverRef = useRef<HTMLFormElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const inputId = useId();
  const hintId = useId();

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    function handlePointerDown(event: MouseEvent): void {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (popoverRef.current?.contains(target)) return;
      if (anchorRef.current?.contains(target)) return;
      onClose();
    }

    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, [anchorRef, onClose]);

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    onSave(message);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLFormElement>): void {
    if (event.key !== ESCAPE_KEY) return;
    event.stopPropagation();
    onClose();
  }

  return (
    <form
      ref={popoverRef}
      role="dialog"
      aria-label={`${MESSAGE_LABEL}: ${skillName}`}
      className="absolute inset-x-0 top-full z-10 mt-1 flex flex-col gap-2 rounded-md border border-(--vscode-sideBarSectionHeader-border,#3c3c3c) bg-(--vscode-sideBar-background,#252526) p-2 shadow-lg"
      onSubmit={handleSubmit}
      onKeyDown={handleKeyDown}
    >
      <label htmlFor={inputId} className="text-xs font-medium">
        {MESSAGE_LABEL}
      </label>
      <input
        ref={inputRef}
        id={inputId}
        type="text"
        value={message}
        aria-describedby={hintId}
        className="w-full rounded border border-(--vscode-input-border,#3c3c3c) bg-(--vscode-input-background,#3c3c3c) px-2 py-1 text-xs text-foreground focus-visible:outline focus-visible:outline-(--vscode-focusBorder,#007fd4)"
        onChange={(event) => setMessage(event.target.value)}
      />
      <p id={hintId} className="m-0 text-xs opacity-70">
        {MESSAGE_HINT}
      </p>
      <div className="flex justify-end gap-2">
        <button type="button" className={CONTROL_BUTTON_CLASS} onClick={onClose}>
          {CANCEL_LABEL}
        </button>
        <button type="submit" className={CONTROL_BUTTON_CLASS}>
          {SAVE_LABEL}
        </button>
      </div>
    </form>
  );
}
