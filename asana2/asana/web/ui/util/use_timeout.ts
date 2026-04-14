import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { ReleasableRef } from "luna/web/tsutil/releasable_ref";
import React from "react";
export const useTimeout = (services: UiServiceSet): {
    timeout: (action: () => void, delayMs?: number) => void;
    clearTimeout: () => void;
} => {
    const timeoutHandle = React.useRef(new ReleasableRef());
    React.useEffect(() => {
        const currentTimeout = timeoutHandle.current;
        return () => currentTimeout.ensureReleased();
    }, []);
    const clearTimeout = React.useCallback(() => {
        timeoutHandle.current.ensureReleased();
    }, []);
    const timeout = React.useCallback((action: () => void, delayMs?: number) => {
        clearTimeout();
        if (delayMs !== undefined) {
            timeoutHandle.current.update(services.chronometer.timeout(action, delayMs));
        }
        else {
            action();
        }
    }, [services, clearTimeout]);
    return { timeout, clearTimeout };
};
