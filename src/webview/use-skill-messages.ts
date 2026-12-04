import { useEffect, useState } from "react";
import { HOST_TO_WEBVIEW_MESSAGE_TYPES, type SkillMessages } from "../shared/index.js";
import { subscribeToHostMessages } from "./host-message-bridge";

const NO_SKILL_MESSAGES: SkillMessages = {};

export function useSkillMessages(): SkillMessages {
  const [skillMessages, setSkillMessages] = useState<SkillMessages>(NO_SKILL_MESSAGES);

  useEffect(() => {
    return subscribeToHostMessages((message) => {
      if (message.type !== HOST_TO_WEBVIEW_MESSAGE_TYPES.skillMessages) return;
      setSkillMessages(message.messages);
    });
  }, []);

  return skillMessages;
}
