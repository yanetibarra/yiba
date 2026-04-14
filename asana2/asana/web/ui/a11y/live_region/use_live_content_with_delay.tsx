import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useTimeout } from "asana/web/ui/util/use_timeout";
import type React from "react";
import { useEffect, useState } from "react";
export const useLiveContentWithDelay = <T extends React.ReactNode>(content: T, services: UiServiceSet): T | null => {
    const [renderDelayPassed, setRenderDelayPassed] = useState<boolean>(false);
    const { timeout, clearTimeout } = useTimeout(services);
    useEffect(() => {
        timeout(() => {
            setRenderDelayPassed(true);
        }, 1000);
        return () => clearTimeout();
    }, [clearTimeout, timeout]);
    return renderDelayPassed ? content : null;
};
