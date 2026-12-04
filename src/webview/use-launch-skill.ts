import { useCallback, useEffect, useState } from "react";
import { HOST_TO_WEBVIEW_MESSAGE_TYPES } from "../shared/index.js";
import { requestLaunchSkill, subscribeToHostMessages } from "./host-message-bridge";

export interface UseLaunchSkillResult {
  launchError: string | undefined;
  launchSkill: (skillName: string) => void;
}

export function useLaunchSkill(): UseLaunchSkillResult {
  const [launchError, setLaunchError] = useState<string | undefined>(undefined);

  useEffect(() => {
    return subscribeToHostMessages((message) => {
      if (message.type !== HOST_TO_WEBVIEW_MESSAGE_TYPES.launchResult) return;
      setLaunchError(message.ok ? undefined : message.error);
    });
  }, []);

  const launchSkill = useCallback((skillName: string) => {
    setLaunchError(undefined);
    requestLaunchSkill(skillName);
  }, []);

  return { launchError, launchSkill };
}
