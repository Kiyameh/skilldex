import { useId, useState } from "react";
import type { CatalogItemKind } from "../shared/index.js";
import { EDIT_WIZARD_LABEL, RESET_WIZARD_LABEL } from "./creation-form-chrome";
import { LightbulbIcon } from "./lightbulb-icon";

const SKILL_WIZARD_NAME = "skill-creation-wizard";
const RULE_WIZARD_NAME = "rule-creation-wizard";
const SKILL_ITEM_LABEL = "skill";
const RULE_ITEM_LABEL = "regla";
const NOTICE_BEFORE = "Esta herramienta usa la skill";
const NOTICE_AFTER_PREFIX = "para ayudarte en la creación de la";
const NOTICE_AFTER_SUFFIX = ". Puedes usarla como viene por defecto, o configurarla a tu gusto:";
export const CONFIRM_RESET_LABEL = "Continuar";
export const DISMISS_RESET_CONFIRM_LABEL = "Atrás";
export const RESET_SKILL_WIZARD_CONFIRM =
  "Esto sustituirá skill-creation-wizard por la versión de fábrica. ¿Continuar?";
export const RESET_RULE_WIZARD_CONFIRM =
  "Esto sustituirá rule-creation-wizard por la versión de fábrica. ¿Continuar?";
const TEMPLATE_ACTION_BUTTON_CLASS =
  "inline-flex cursor-pointer items-center rounded-md border border-(--vscode-sideBarSectionHeader-border,#3c3c3c) px-2.5 py-1.5 text-sm hover:bg-(--vscode-toolbar-hoverBackground,#ffffff14) focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-(--vscode-focusBorder,#007fd4)";

interface CreationTemplateNoticeProps {
  kind: CatalogItemKind;
  onEdit: () => void;
  onReset: () => void;
}

export function CreationTemplateNotice({ kind, onEdit, onReset }: CreationTemplateNoticeProps) {
  const [awaitingResetConfirmation, setAwaitingResetConfirmation] = useState(false);
  const confirmHeadingId = useId();
  const wizardName = kind === "skill" ? SKILL_WIZARD_NAME : RULE_WIZARD_NAME;
  const itemLabel = kind === "skill" ? SKILL_ITEM_LABEL : RULE_ITEM_LABEL;
  const confirmMessage = kind === "skill" ? RESET_SKILL_WIZARD_CONFIRM : RESET_RULE_WIZARD_CONFIRM;

  return (
    <aside
      className="mt-auto shrink-0 rounded-md border border-yellow-500/45 bg-transparent px-3 py-2 text-xs text-foreground"
      aria-label={`${NOTICE_BEFORE} ${wizardName} ${NOTICE_AFTER_PREFIX} ${itemLabel}${NOTICE_AFTER_SUFFIX}`}
    >
      <p className="m-0 flex flex-wrap items-center gap-x-1 gap-y-1">
        <span>{NOTICE_BEFORE}</span>
        <span className="inline-flex items-center gap-1 font-medium text-amber-400/75">
          <LightbulbIcon className="shrink-0 text-amber-400/75" />
          <span>{wizardName}</span>
        </span>
        <span>
          {NOTICE_AFTER_PREFIX} {itemLabel}
          {NOTICE_AFTER_SUFFIX}
        </span>
      </p>
      {awaitingResetConfirmation ? (
        <div
          className="mt-2"
          role="alertdialog"
          aria-modal="true"
          aria-labelledby={confirmHeadingId}
        >
          <p id={confirmHeadingId} className="m-0">
            {confirmMessage}
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            <button
              type="button"
              className={TEMPLATE_ACTION_BUTTON_CLASS}
              onClick={() => setAwaitingResetConfirmation(false)}
            >
              {DISMISS_RESET_CONFIRM_LABEL}
            </button>
            <button
              type="button"
              className={TEMPLATE_ACTION_BUTTON_CLASS}
              onClick={() => {
                setAwaitingResetConfirmation(false);
                onReset();
              }}
            >
              {CONFIRM_RESET_LABEL}
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-2 flex flex-wrap gap-2">
          <button type="button" className={TEMPLATE_ACTION_BUTTON_CLASS} onClick={onEdit}>
            {EDIT_WIZARD_LABEL}
          </button>
          <button
            type="button"
            className={TEMPLATE_ACTION_BUTTON_CLASS}
            onClick={() => setAwaitingResetConfirmation(true)}
          >
            {RESET_WIZARD_LABEL}
          </button>
        </div>
      )}
    </aside>
  );
}
