import { PRIMARY_CONTROL_BUTTON_CLASS, REVEAL_ON_CARD_CLASS } from "./card-control-classes";
import { SendIcon } from "./send-icon";

interface LaunchButtonProps {
  onClick: () => void;
}

const SEND_TO_CHAT_LABEL = "Enviar al chat";

export function LaunchButton({ onClick }: LaunchButtonProps) {
  return (
    <button
      type="button"
      className={`${PRIMARY_CONTROL_BUTTON_CLASS} ${REVEAL_ON_CARD_CLASS}`}
      onClick={onClick}
    >
      <span>{SEND_TO_CHAT_LABEL}</span>
      <SendIcon />
    </button>
  );
}
