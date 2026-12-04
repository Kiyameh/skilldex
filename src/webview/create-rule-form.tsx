import { useState } from "react";
import { NEW_RULE_FILE_TOKEN, type CatalogItem } from "../shared/index.js";
import { AutogrowTextarea } from "./autogrow-textarea";
import {
  CreationFormActions,
  CreationFormHeader,
  FIELD_CLASS,
  OriginInfoBox,
} from "./creation-form-chrome";

interface CreateRuleFormProps {
  originSentence: string;
  rules: readonly CatalogItem[];
  onClose: () => void;
  onSubmit: (fields: {
    ruleName: string;
    ruleFile: string;
    newFileName: string;
    description: string;
  }) => void;
}

const TITLE = "Añadir nueva regla";
const FILE_LABEL = "¿Dónde quieres ponerla?";
const NEW_FILE_LABEL = "Nuevo archivo de reglas";
const NEW_FILE_NAME_LABEL = "Nombre del nuevo archivo";
const NAME_LABEL = "Nombre de la regla";
const DESCRIPTION_LABEL =
  "Describe en un par de párrafos lo que debería hacer la regla, el agente te guiará en la creación";

export function CreateRuleForm({ originSentence, rules, onClose, onSubmit }: CreateRuleFormProps) {
  const [ruleFile, setRuleFile] = useState(NEW_RULE_FILE_TOKEN);
  const [newFileName, setNewFileName] = useState("");
  const [ruleName, setRuleName] = useState("");
  const [description, setDescription] = useState("");
  const isNewFile = ruleFile === NEW_RULE_FILE_TOKEN;
  const newFileNameIsValid = !isNewFile || newFileName.trim().length > 0;
  const canSubmit =
    ruleName.trim().length > 0 && description.trim().length > 0 && newFileNameIsValid;

  const handleSubmit = (): void => {
    if (!canSubmit) return;
    onSubmit({
      ruleName: ruleName.trim(),
      ruleFile,
      newFileName: isNewFile ? newFileName.trim() : "",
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
        {FILE_LABEL}
        <select
          value={ruleFile}
          className={FIELD_CLASS}
          onChange={(event) => setRuleFile(event.target.value)}
        >
          <option value={NEW_RULE_FILE_TOKEN}>{NEW_FILE_LABEL}</option>
          {rules.map((rule) => (
            <option key={rule.id} value={rule.id}>
              {rule.title ?? rule.id}
            </option>
          ))}
        </select>
      </label>
      {isNewFile ? (
        <label className="flex flex-col gap-1 text-xs">
          {NEW_FILE_NAME_LABEL}
          <input
            type="text"
            value={newFileName}
            className={FIELD_CLASS}
            onChange={(event) => setNewFileName(event.target.value)}
          />
        </label>
      ) : null}
      <label className="flex flex-col gap-1 text-xs">
        {NAME_LABEL}
        <input
          type="text"
          value={ruleName}
          className={FIELD_CLASS}
          onChange={(event) => setRuleName(event.target.value)}
        />
      </label>
      <label className="flex flex-col gap-1 text-xs">
        {DESCRIPTION_LABEL}
        <AutogrowTextarea value={description} className={FIELD_CLASS} onChange={setDescription} />
      </label>
      <CreationFormActions submitDisabled={!canSubmit} onCancel={onClose} />
    </form>
  );
}
