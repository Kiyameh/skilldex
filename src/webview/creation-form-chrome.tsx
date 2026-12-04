import { CloseXIcon } from "./close-x-icon";
import { InfoCircleIcon } from "./info-circle-icon";
import { SendIcon } from "./send-icon";

export const CLOSE_LABEL = "Cerrar";
export const SUBMIT_TO_CHAT_LABEL = "Enviar al chat";
export const FIELD_CLASS =
  "w-full rounded-md border-0 bg-transparent px-3 py-2 text-sm text-foreground outline-1 outline-(--vscode-input-background,#3c3c3c)";

const CLOSE_BUTTON_CLASS =
  "inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-sm border border-red-500 bg-transparent text-red-500 hover:bg-red-500/10 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-(--vscode-focusBorder,#007fd4)";

interface CreationFormHeaderProps {
  title: string;
  onClose: () => void;
}

export function CreationFormHeader({ title, onClose }: CreationFormHeaderProps) {
  return (
    <div className="my-3 flex items-center justify-between gap-2">
      <h2 className="m-0 text-sm font-semibold">{title}</h2>
      <button type="button" aria-label={CLOSE_LABEL} className={CLOSE_BUTTON_CLASS} onClick={onClose}>
        <CloseXIcon />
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

interface SendToChatButtonProps {
  disabled: boolean;
}

export function SendToChatButton({ disabled }: SendToChatButtonProps) {
  return (
    <button
      type="submit"
      disabled={disabled}
      className="inline-flex cursor-pointer items-center gap-1.5 self-end rounded-md bg-(--vscode-button-background,#0e639c) px-3 py-1.5 text-sm text-(--vscode-button-foreground,#ffffff) disabled:cursor-not-allowed disabled:opacity-50"
    >
      <SendIcon />
      {SUBMIT_TO_CHAT_LABEL}
    </button>
  );
}
