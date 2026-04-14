import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useTimeout } from "asana/web/ui/util/use_timeout";
import { useEffect, useState } from "react";
export type CssTransitionState = "invisible" | "appearing-start" | "appearing-end" | "visible" | "disappearing-start" | "disappearing-end";
export interface UseCssTransitionProps {
    services: UiServiceSet;
    isOpen: boolean;
    isDisabled?: boolean;
    enterAnimationDurationMs?: number;
    exitAnimationDurationMs?: number;
    enterDelayMs?: number;
    exitDelayMs?: number;
    onEnter?: () => void;
    onExit?: () => void;
}
export const useCssTransition = ({ isOpen, isDisabled, services, enterAnimationDurationMs = 0, exitAnimationDurationMs = 0, enterDelayMs, exitDelayMs, onEnter, onExit, }: UseCssTransitionProps): {
    currentState: CssTransitionState;
} => {
    const [currentState, setCurrentState] = useState<CssTransitionState>("invisible");
    const { timeout: transitionTimeout } = useTimeout(services);
    const isFullyVisible = currentState === "visible";
    const isFullyInvisible = currentState === "invisible";
    useEffect(() => {
        if (isDisabled) {
            return;
        }
        if (isOpen && !isFullyVisible) {
            if (enterDelayMs) {
                transitionTimeout(() => {
                    setCurrentState("appearing-start");
                }, enterDelayMs);
            }
            else {
                setCurrentState("appearing-start");
            }
        }
    }, [enterDelayMs, isOpen, isDisabled, isFullyVisible, transitionTimeout]);
    useEffect(() => {
        if (isDisabled) {
            return;
        }
        if (!isOpen && !isFullyInvisible) {
            if (exitDelayMs) {
                transitionTimeout(() => {
                    setCurrentState("disappearing-start");
                }, exitDelayMs);
            }
            else {
                setCurrentState("disappearing-start");
            }
        }
    }, [exitDelayMs, isOpen, isDisabled, isFullyInvisible, transitionTimeout]);
    useEffect(() => {
        if (isDisabled) {
            return;
        }
        if (currentState === "appearing-start") {
            setCurrentState("appearing-end");
            transitionTimeout(() => {
                setCurrentState("visible");
                onEnter?.();
            }, (enterDelayMs ?? 0) + enterAnimationDurationMs);
        }
        else if (currentState === "disappearing-start") {
            setCurrentState("disappearing-end");
            transitionTimeout(() => {
                setCurrentState("invisible");
                onExit?.();
            }, (exitDelayMs ?? 0) + exitAnimationDurationMs);
        }
    }, [
        currentState,
        enterAnimationDurationMs,
        enterDelayMs,
        exitAnimationDurationMs,
        exitDelayMs,
        isDisabled,
        onEnter,
        onExit,
        transitionTimeout,
    ]);
    return { currentState };
};
