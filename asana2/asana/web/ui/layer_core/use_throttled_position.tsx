import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useAncestorLayerReposition } from "asana/web/ui/layer_core/context/layer_position_context";
import { eagerThrottle } from "asana/web/util/throttle_debounce/throttle_debounce";
import React from "react";
export type AnchorPosition = {
    anchorTop: number;
    anchorBottom: number;
    anchorLeft: number;
    anchorRight: number;
} | null;
export type UseThrottledPositionProps = {
    anchorRef: React.RefObject<HTMLElement | null>;
    services: UiServiceSet;
    throttleDurationMs: number;
    isRemeasureEnabled: boolean;
    beforeAnchorPositionUpdate?: () => void;
};
export const UPDATE_THROTTLE_DURATION = 100;
export const SHORT_SHOW_DELAY_MS = 300;
export const LONG_SHOW_DELAY_MS = 500;
const useAnchorPositionState = (): [
    AnchorPosition,
    (domRect: DOMRect) => void
] => {
    const [anchorTop, setAnchorTop] = React.useState<number | null>(null);
    const [anchorBottom, setAnchorBottom] = React.useState<number | null>(null);
    const [anchorLeft, setAnchorLeft] = React.useState<number | null>(null);
    const [anchorRight, setAnchorRight] = React.useState<number | null>(null);
    const setAnchorPosition = React.useCallback(({ top, bottom, left, right }: DOMRect) => {
        setAnchorTop(Math.round(top));
        setAnchorBottom(Math.round(bottom));
        setAnchorLeft(Math.round(left));
        setAnchorRight(Math.round(right));
    }, []);
    const anchorPosition = React.useMemo(() => {
        if (anchorTop === null ||
            anchorBottom === null ||
            anchorLeft === null ||
            anchorRight === null) {
            return null;
        }
        return {
            anchorTop,
            anchorBottom,
            anchorLeft,
            anchorRight,
        };
    }, [anchorBottom, anchorLeft, anchorRight, anchorTop]);
    return [anchorPosition, setAnchorPosition];
};
export const useThrottledPosition = ({ anchorRef, services, throttleDurationMs, isRemeasureEnabled, beforeAnchorPositionUpdate, }: UseThrottledPositionProps) => {
    const [anchorPosition, setAnchorPosition] = useAnchorPositionState();
    const forceAnchorPositionUpdate = React.useCallback((): void => {
        if (!isRemeasureEnabled) {
            return;
        }
        beforeAnchorPositionUpdate?.();
        const anchorClientRect = anchorRef.current?.getBoundingClientRect?.();
        if (!anchorClientRect) {
            services.errorNotification.recordWarning(`useThrottledPosition's anchorRef current is null:
                        ${anchorRef.current === null} or getBoundingClientRect was undefined: ${anchorRef.current?.getBoundingClientRect === undefined}`, {
                assigneeTaskId: "1202843871597503",
            });
            return;
        }
        setAnchorPosition(anchorClientRect);
    }, [
        anchorRef,
        beforeAnchorPositionUpdate,
        isRemeasureEnabled,
        services.errorNotification,
        setAnchorPosition,
    ]);
    const throttleForUpdatingAnchorPosition = React.useRef(eagerThrottle(forceAnchorPositionUpdate, throttleDurationMs, services.chronometer));
    const requestAnchorPositionUpdate = React.useCallback((): void => {
        if (!isRemeasureEnabled) {
            return;
        }
        throttleForUpdatingAnchorPosition.current.invoke();
    }, [isRemeasureEnabled]);
    React.useLayoutEffect(() => {
        throttleForUpdatingAnchorPosition.current = eagerThrottle(forceAnchorPositionUpdate, throttleDurationMs, services.chronometer);
        const currentThrottleForUpdatingAnchorPosition = throttleForUpdatingAnchorPosition.current;
        if (isRemeasureEnabled) {
            currentThrottleForUpdatingAnchorPosition.invoke();
        }
        return function cleanup() {
            currentThrottleForUpdatingAnchorPosition.release();
        };
    }, [forceAnchorPositionUpdate, isRemeasureEnabled, services.chronometer, throttleDurationMs]);
    useAncestorLayerReposition(forceAnchorPositionUpdate);
    return { anchorPosition, requestAnchorPositionUpdate, forceAnchorPositionUpdate };
};
