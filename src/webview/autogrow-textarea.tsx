import { useLayoutEffect, useRef } from "react";

const MIN_TEXTAREA_HEIGHT_PX = 72;
const MAX_TEXTAREA_HEIGHT_PX = 320;

interface AutogrowTextareaProps {
  value: string;
  className: string;
  onChange: (value: string) => void;
}

export function AutogrowTextarea({ value, className, onChange }: AutogrowTextareaProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useLayoutEffect(() => {
    const textarea = textareaRef.current;
    if (textarea === null) return;
    textarea.style.height = "auto";
    const nextHeight = Math.min(
      Math.max(textarea.scrollHeight, MIN_TEXTAREA_HEIGHT_PX),
      MAX_TEXTAREA_HEIGHT_PX,
    );
    textarea.style.height = `${nextHeight}px`;
    textarea.style.overflowY = textarea.scrollHeight > MAX_TEXTAREA_HEIGHT_PX ? "auto" : "hidden";
  }, [value]);

  return (
    <textarea
      ref={textareaRef}
      value={value}
      rows={3}
      className={`${className} resize-none overflow-hidden`}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}
