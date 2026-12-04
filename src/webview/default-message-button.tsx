import type { Ref } from "react";
import { CONTROL_BUTTON_CLASS, REVEAL_ON_CARD_CLASS } from "./card-control-classes";
import { MessageIcon } from "./message-icon";

interface DefaultMessageButtonProps {
  expanded: boolean;
  onClick: () => void;
  ref?: Ref<HTMLButtonElement>;
}

const EDIT_MESSAGE_LABEL = "Editar msg";

export function DefaultMessageButton({ expanded, onClick, ref }: DefaultMessageButtonProps) {
  return (
    <button
      ref={ref}
      type="button"
      aria-haspopup="dialog"
      aria-expanded={expanded}
      className={`${CONTROL_BUTTON_CLASS} ${REVEAL_ON_CARD_CLASS}`}
      onClick={onClick}
    >
      <span>{EDIT_MESSAGE_LABEL}</span>
      <MessageIcon />
    </button>
  );
}
