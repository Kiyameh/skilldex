import { useState } from "react";
import type { CreateCatalogItemInvocation } from "../shared/index.js";
import { AutogrowTextarea } from "./autogrow-textarea";
import {
  CreationFormActions,
  CreationFormHeader,
  FIELD_CLASS,
  OriginInfoBox,
} from "./creation-form-chrome";
import { EnabledToggle } from "./enabled-toggle";
import { isKebabCaseSkillName } from "./is-kebab-case-skill-name";

interface CreateSkillFormProps {
  originSentence: string;
  onClose: () => void;
  onSubmit: (fields: {
    skillName: string;
    invocation: CreateCatalogItemInvocation;
    description: string;
  }) => void;
}

const TITLE = "Añadir nueva skill";
const NAME_LABEL = "Nombre de la skill";
const INVOCATION_LABEL = "¿Quieres que se ejecute por agentes o solo cuando tú la invocas?";
const DESCRIPTION_LABEL =
  "Describe en un par de párrafos lo que debería hacer la skill, el agente te guiará en el proceso";
const NAME_VALIDATION_MESSAGE = "Usa kebab-case en minúsculas, por ejemplo git-commit";
const AUTO_LABEL = "Agentes";
const MANUAL_LABEL = "Solo tú";

export function CreateSkillForm({ originSentence, onClose, onSubmit }: CreateSkillFormProps) {
  const [skillName, setSkillName] = useState("");
  const [agentsMayRun, setAgentsMayRun] = useState(true);
  const [description, setDescription] = useState("");
  const nameIsValid = isKebabCaseSkillName(skillName);
  const descriptionIsValid = description.trim().length > 0;
  const showNameError = skillName.trim().length > 0 && !nameIsValid;
  const canSubmit = nameIsValid && descriptionIsValid;

  const handleSubmit = (): void => {
    if (!canSubmit) return;
    onSubmit({
      skillName: skillName.trim(),
      invocation: agentsMayRun ? "auto" : "manual",
      description: description.trim(),
    });
  };

  return (
    <form
      className="flex min-h-0 flex-1 flex-col gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        handleSubmit();
      }}
    >
      <CreationFormHeader title={TITLE} onClose={onClose} />
      <OriginInfoBox>{originSentence}</OriginInfoBox>
      <label className="flex flex-col gap-1 text-xs">
        {NAME_LABEL}
        <input
          type="text"
          value={skillName}
          aria-invalid={showNameError}
          className={FIELD_CLASS}
          onChange={(event) => setSkillName(event.target.value)}
        />
      </label>
      {showNameError ? (
        <p className="m-0 text-xs text-red-400" role="alert">
          {NAME_VALIDATION_MESSAGE}
        </p>
      ) : null}
      <div className="flex flex-col items-start gap-1">
        <p className="m-0 text-xs">{INVOCATION_LABEL}</p>
        <EnabledToggle
          enabled={agentsMayRun}
          enabledLabel={AUTO_LABEL}
          disabledLabel={MANUAL_LABEL}
          onToggle={setAgentsMayRun}
        />
      </div>
      <label className="flex flex-col gap-1 text-xs">
        {DESCRIPTION_LABEL}
        <AutogrowTextarea value={description} className={FIELD_CLASS} onChange={setDescription} />
      </label>
      <CreationFormActions submitDisabled={!canSubmit} onCancel={onClose} />
    </form>
  );
}
