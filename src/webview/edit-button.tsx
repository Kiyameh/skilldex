import { CONTROL_BUTTON_CLASS, REVEAL_ON_CARD_CLASS } from "./card-control-classes";
import { PencilIcon } from "./pencil-icon";

interface EditButtonProps {
  onClick: () => void;
  label?: string;
}

const DEFAULT_EDIT_LABEL = "Editar";

export function EditButton({ onClick, label = DEFAULT_EDIT_LABEL }: EditButtonProps) {
  return (
    <button
      type="button"
      className={`${CONTROL_BUTTON_CLASS} ${REVEAL_ON_CARD_CLASS}`}
      onClick={onClick}
    >
      <span>{label}</span>
      <PencilIcon />
    </button>
  );
}
