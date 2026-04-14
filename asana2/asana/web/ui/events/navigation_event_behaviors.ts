import type { MouseEvent } from "react";
export const shouldUseDefaultEventBehaviors = (event: MouseEvent): boolean => {
    return (event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.button === 1);
};
