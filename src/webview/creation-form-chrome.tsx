import { CloseXIcon } from "./close-x-icon";
import { InfoCircleIcon } from "./info-circle-icon";
import { SendIcon } from "./send-icon";

export const CLOSE_LABEL = "Cerrar";
export const CANCEL_LABEL = "Cancelar";
export const SUBMIT_TO_CHAT_LABEL = "Enviar al chat";
export const EDIT_WIZARD_LABEL = "Editar skill";
export const RESET_WIZARD_LABEL = "Restablecer";
export const FIELD_CLASS =
  "w-full rounded-md border-0 bg-transparent px-3 py-2 text-sm text-foreground outline-1 outline-(--vscode-input-background,#3c3c3c)";

const CLOSE_BUTTON_CLASS =
  "inline-flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-sm border border-red-400/35 bg-transparent p-0 text-red-400/70 hover:bg-red-400/10 hover:text-red-400 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-(--vscode-focusBorder,#007fd4)";

interface CreationFormHeaderProps {
  title: string;
  onClose: () => void;
}

export function CreationFormHeader({ title, onClose }: CreationFormHeaderProps) {
  return (
    <div className="my-3 flex items-center justify-between gap-2">
      <h2 className="m-0 text-sm font-semibold">{title}</h2>
      <button
        type="button"
        aria-label={CLOSE_LABEL}
        className={CLOSE_BUTTON_CLASS}
        onClick={onClose}
      >
        <CloseXIcon className="size-3.5" />
      </button>
    </div>
  );
}

interface OriginInfoBoxProps {
  children: string;
}

export function OriginInfoBox({ children }: OriginInfoBoxProps) {
  return (
    <p className="m-0 flex items-start gap-2 rounded-md bg-blue-500/15 px-3 py-2 text-xs text-blue-400">
      <InfoCircleIcon className="mt-0.5 shrink-0" />
      <span>{children}</span>
    </p>
  );
}

const SECONDARY_FORM_BUTTON_CLASS =
  "inline-flex cursor-pointer items-center rounded-md border border-(--vscode-sideBarSectionHeader-border,#3c3c3c) bg-transparent px-3 py-1.5 text-sm text-foreground hover:bg-(--vscode-toolbar-hoverBackground,#ffffff14) focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-(--vscode-focusBorder,#007fd4)";
const PRIMARY_FORM_BUTTON_CLASS =
  "inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-(--vscode-button-background,#0e639c) px-3 py-1.5 text-sm text-(--vscode-button-foreground,#ffffff) disabled:cursor-not-allowed disabled:opacity-50";

interface CreationFormActionsProps {
  submitDisabled: boolean;
  onCancel: () => void;
}

export function CreationFormActions({ submitDisabled, onCancel }: CreationFormActionsProps) {
  return (
    <div className="flex items-center justify-end gap-2">
      <button type="button" className={SECONDARY_FORM_BUTTON_CLASS} onClick={onCancel}>
        {CANCEL_LABEL}
      </button>
      <button type="submit" disabled={submitDisabled} className={PRIMARY_FORM_BUTTON_CLASS}>
        <SendIcon />
        {SUBMIT_TO_CHAT_LABEL}
      </button>
    </div>
  );
}
