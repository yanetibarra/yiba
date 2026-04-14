import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { ReleasableRef } from "luna/web/tsutil/releasable_ref";
import React from "react";
export const POLLING_INTERVAL_MS = 200;
export interface UsePollingAnchorPositionOptions {
    services: UiServiceSet;
    isLayerVisible: boolean;
    requestAnchorPositionUpdate: () => void;
}
export const usePollingAnchorPosition = ({ services, isLayerVisible, requestAnchorPositionUpdate, }: UsePollingAnchorPositionOptions): void => {
    const maybeUpdateAnchorPositionAndVisibility = React.useCallback(() => {
        if (!isLayerVisible) {
            return;
        }
        requestAnchorPositionUpdate();
    }, [requestAnchorPositionUpdate, isLayerVisible]);
    const timer = React.useRef(new ReleasableRef());
    React.useLayoutEffect(() => {
        const timerRef = timer.current;
        return () => {
            timerRef.ensureReleased();
        };
    }, []);
    const registerListeners = React.useCallback(() => {
        timer.current.update(services.chronometer.interval(maybeUpdateAnchorPositionAndVisibility, POLLING_INTERVAL_MS, "PollingLayerAnchor"));
    }, [services.chronometer, maybeUpdateAnchorPositionAndVisibility]);
    const unregisterListeners = React.useCallback(() => {
        timer.current.ensureReleased();
    }, []);
    React.useLayoutEffect(() => {
        if (isLayerVisible) {
            registerListeners();
        }
        else {
            unregisterListeners();
        }
    }, [isLayerVisible, registerListeners, unregisterListeners]);
};
