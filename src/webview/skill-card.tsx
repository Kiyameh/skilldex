import { useRef, useState } from "react";
import type { CatalogItem } from "../shared/index.js";
import { DefaultMessageButton } from "./default-message-button";
import { EditButton } from "./edit-button";
import { EnabledToggle } from "./enabled-toggle";
import { formatSkillInvocationSize } from "./format-skill-invocation-size";
import { LaunchButton } from "./launch-button";
import { SkillMessagePopover } from "./skill-message-popover";
import { WandIcon } from "./wand-icon";

interface SkillCardProps {
  item: CatalogItem;
  onToggleEnabled: (item: CatalogItem, nextEnabled: boolean) => void;
  onOpenItem: (item: CatalogItem) => void;
  defaultMessage: string | undefined;
  onLaunchSkill: (skillName: string) => void;
  onSaveSkillMessage: (skillName: string, message: string) => void;
  toggleDisabled?: boolean;
}

const MISSING_DESCRIPTION = "Sin descripción";
const EDIT_SKILL_LABEL = "Editar Skill";

export function SkillCard({
  item,
  onToggleEnabled,
  onOpenItem,
  defaultMessage,
  onLaunchSkill,
  onSaveSkillMessage,
  toggleDisabled = false,
}: SkillCardProps) {
  const [isMessagePopoverOpen, setIsMessagePopoverOpen] = useState(false);
  const messageButtonRef = useRef<HTMLButtonElement>(null);
  const name = item.title ?? item.id;
  const description = item.description ?? MISSING_DESCRIPTION;
  const version = item.version;
  const sizeLine = formatSkillInvocationSize(item.characterCount ?? 0);

  function closeMessagePopover(): void {
    setIsMessagePopoverOpen(false);
    messageButtonRef.current?.focus();
  }

  function saveMessage(message: string): void {
    onSaveSkillMessage(name, message);
    closeMessagePopover();
  }

  return (
    <article
      className="group relative rounded border border-(--vscode-sideBarSectionHeader-border,#3c3c3c) px-3 py-2"
      aria-label={name}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <header className="flex min-w-0 items-center gap-1.5">
            <WandIcon className="size-3.5 shrink-0 text-teal-400" />
            <div className="flex min-w-0 items-baseline gap-2">
              <h4 className="m-0 truncate text-sm font-medium">{name}</h4>
              {version !== undefined ? (
                <span className="shrink-0 text-xs opacity-70">{version}</span>
              ) : null}
            </div>
          </header>
          <div className="max-h-0 overflow-hidden transition-[max-height] duration-300 ease-out group-hover:max-h-56 group-focus-within:max-h-56">
            <div className="pt-3">
              <p className="m-0 text-xs opacity-80">{description}</p>
              <p className="m-0 mt-1 text-xs text-blue-500">{sizeLine}</p>
            </div>
          </div>
        </div>
        <div className="flex shrink-0 flex-col items-end">
          <EnabledToggle
            enabled={item.enabled}
            disabled={toggleDisabled}
            onToggle={(nextEnabled) => onToggleEnabled(item, nextEnabled)}
          />
          <div className="flex max-h-0 flex-col items-end overflow-hidden transition-[max-height] duration-300 ease-out group-hover:max-h-40 group-focus-within:max-h-40">
            <div className="flex flex-col items-end gap-1.5 pt-1.5">
              <EditButton label={EDIT_SKILL_LABEL} onClick={() => onOpenItem(item)} />
              <DefaultMessageButton
                ref={messageButtonRef}
                expanded={isMessagePopoverOpen}
                onClick={() => setIsMessagePopoverOpen((isOpen) => !isOpen)}
              />
              <LaunchButton onClick={() => onLaunchSkill(name)} />
            </div>
          </div>
        </div>
      </div>
      {isMessagePopoverOpen ? (
        <SkillMessagePopover
          skillName={name}
          initialMessage={defaultMessage ?? ""}
          anchorRef={messageButtonRef}
          onSave={saveMessage}
          onClose={closeMessagePopover}
        />
      ) : null}
    </article>
  );
}
