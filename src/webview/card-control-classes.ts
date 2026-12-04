const CONTROL_BUTTON_BASE_CLASS =
  "inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md border px-1.5 py-0.5 text-xs transition-colors focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-(--vscode-focusBorder,#007fd4)";

export const CONTROL_BUTTON_CLASS = `${CONTROL_BUTTON_BASE_CLASS} border-(--vscode-sideBarSectionHeader-border,#3c3c3c) hover:bg-(--vscode-toolbar-hoverBackground,#ffffff14)`;

export const PRIMARY_CONTROL_BUTTON_CLASS = `${CONTROL_BUTTON_BASE_CLASS} border-transparent bg-(--vscode-button-background,#0e639c) text-(--vscode-button-foreground,#ffffff) hover:bg-(--vscode-button-hoverBackground,#1177bb)`;

export const REVEAL_ON_CARD_CLASS =
  "opacity-0 focus-visible:opacity-90 group-hover:opacity-90 group-focus-within:opacity-90";
