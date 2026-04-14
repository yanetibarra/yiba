import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { ReleasableRef } from "luna/web/tsutil/releasable_ref";
import React from "react";
export const useOnWindowResize = ({ memoizedCallback, services, }: {
    memoizedCallback: () => void;
    services: UiServiceSet;
}): void => {
    React.useLayoutEffect(() => {
        const windowResizeListener = new ReleasableRef();
        windowResizeListener.update(services.window.addEventListener("resize", memoizedCallback));
        return () => {
            windowResizeListener.ensureReleased();
        };
    }, [services.window, memoizedCallback]);
};
