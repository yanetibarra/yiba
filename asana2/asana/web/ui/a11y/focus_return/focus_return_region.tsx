import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type Releasable from "luna/web/tsutil/releasable";
import React from "react";
type FocusReturnContext = {
    focusableMounted: (id: string, ref: React.RefObject<HTMLElement>) => void;
    focusableUnmounted: (id: string) => void;
    notifyFocus: (id: string) => void;
    notifyBlur: (id: string) => void;
    registerFallback: (instance: HTMLElement | null) => void;
    returnFocus: () => void;
    cancelNextFocusReturn: () => void;
};
export const FocusReturnContextReactContext: React.Context<FocusReturnContext | null> = React.createContext<FocusReturnContext | null>(null);
type FocusableEntry = {
    id: string;
    ref: React.RefObject<HTMLElement>;
    everFocused: boolean;
    isFocused: boolean;
};
type FocusReturnRegionProps = {
    children?: React.ReactNode;
    isDisabled?: boolean;
    customFallbackRef?: React.RefObject<HTMLElement>;
    services: UiServiceSet;
};
export type FocusReturnRegionImperativeRef = {
    returnFocus: () => void;
    cancelNextFocusReturn: () => void;
    focusedRef: React.RefObject<HTMLElement> | null;
    fallbackRef: React.RefObject<HTMLElement> | null;
};
export const FocusReturnRegion: React.ForwardRefComponent<FocusReturnRegionImperativeRef, FocusReturnRegionProps> = React.forwardRef<FocusReturnRegionImperativeRef, FocusReturnRegionProps>(({ children, customFallbackRef, isDisabled, services }, imperativeRef) => {
    const focusQueue = React.useRef<FocusableEntry[]>([]);
    const focusedRef = React.useRef<HTMLElement | null>(null);
    const fallbackRef = React.useRef<HTMLElement | null>(null);
    const pendingNotifications = React.useRef<{
        id: string;
        type: "focus" | "blur";
    }[]>([]);
    const returnFocusTimeoutRef = React.useRef<Releasable | null>(null);
    const cancelNextFocusReturnRef = React.useRef(false);
    const parentRegion = React.useContext(FocusReturnContextReactContext);
    const parentRegionRef = React.useRef(parentRegion);
    React.useEffect(() => {
        parentRegionRef.current = parentRegion;
    }, [parentRegion]);
    React.useEffect(() => {
        return () => {
            if (returnFocusTimeoutRef.current) {
                returnFocusTimeoutRef.current.release();
            }
            if (parentRegionRef.current) {
                parentRegionRef.current.returnFocus();
            }
        };
    }, []);
    const findEntry = React.useCallback((id: string) => {
        const idx = focusQueue.current.findIndex(entry => entry.id === id);
        return { idx, entry: idx === -1 ? undefined : focusQueue.current[idx] };
    }, []);
    const returnFocus = React.useCallback(() => {
        if (returnFocusTimeoutRef.current) {
            returnFocusTimeoutRef.current.release();
            returnFocusTimeoutRef.current = null;
        }
        const mostRecentFocused = focusQueue.current.filter(entry => entry.everFocused).pop();
        if (mostRecentFocused) {
            mostRecentFocused.ref.current?.focus();
            return;
        }
        const firstMounted = focusQueue.current[0];
        if (firstMounted) {
            firstMounted.ref.current?.focus();
            return;
        }
        if (customFallbackRef) {
            if (customFallbackRef.current) {
                customFallbackRef.current.focus();
            }
            return;
        }
        if (fallbackRef.current) {
            fallbackRef.current.focus();
            return;
        }
        services.errorNotification.recordWarning("FocusReturnRegion: No focusable descendants or fallbacks are registered in this region. Cannot return focus.");
    }, [customFallbackRef, services.errorNotification]);
    const notifyFocus = React.useCallback((id: string) => {
        const { idx, entry } = findEntry(id);
        if (!entry) {
            pendingNotifications.current.push({ id, type: "focus" });
            return;
        }
        const updatedEntry: FocusableEntry = {
            ...entry,
            everFocused: true,
            isFocused: true,
        };
        const others = focusQueue.current
            .filter((_, i) => i !== idx)
            .map(otherEntry => ({ ...otherEntry, isFocused: false }));
        focusQueue.current = [...others, updatedEntry];
        focusedRef.current = updatedEntry.ref.current;
    }, [findEntry]);
    const notifyBlur = React.useCallback((id: string) => {
        const { idx, entry } = findEntry(id);
        if (!entry) {
            pendingNotifications.current.push({ id, type: "blur" });
            return;
        }
        focusQueue.current = [
            ...focusQueue.current.slice(0, idx),
            { ...entry, isFocused: false },
            ...focusQueue.current.slice(idx + 1),
        ];
        focusedRef.current = null;
    }, [findEntry]);
    const focusableMounted = React.useCallback((id: string, ref: React.RefObject<HTMLElement>) => {
        if (focusQueue.current.some(entry => entry.id === id)) {
            return;
        }
        focusQueue.current = [
            ...focusQueue.current,
            { id, ref, everFocused: false, isFocused: false },
        ];
        pendingNotifications.current = pendingNotifications.current.filter(notification => {
            if (notification.id !== id) {
                return true;
            }
            if (notification.type === "focus") {
                notifyFocus(notification.id);
            }
            else if (notification.type === "blur") {
                notifyBlur(notification.id);
            }
            return false;
        });
    }, [notifyFocus, notifyBlur]);
    const focusableUnmounted = React.useCallback((id: string) => {
        const { idx, entry: removedEntry } = findEntry(id);
        if (!removedEntry) {
            services.errorNotification.recordWarning("FocusReturnRegion: No registered descendant with this id");
            return;
        }
        focusQueue.current = [
            ...focusQueue.current.slice(0, idx),
            ...focusQueue.current.slice(idx + 1),
        ];
        pendingNotifications.current = pendingNotifications.current.filter(notification => notification.id !== id);
        if (removedEntry.isFocused) {
            focusedRef.current = null;
        }
        if (!isDisabled && removedEntry.isFocused) {
            if (returnFocusTimeoutRef.current) {
                returnFocusTimeoutRef.current.release();
                returnFocusTimeoutRef.current = null;
            }
            if (cancelNextFocusReturnRef.current) {
                cancelNextFocusReturnRef.current = false;
                return;
            }
            returnFocusTimeoutRef.current = services.window.requestAnimationFrame(() => {
                if (focusQueue.current.length > 0 ||
                    customFallbackRef ||
                    fallbackRef.current !== null) {
                    returnFocus();
                }
            });
        }
    }, [
        customFallbackRef,
        findEntry,
        isDisabled,
        returnFocus,
        services.errorNotification,
        services.window,
    ]);
    const cancelNextFocusReturn = React.useCallback(() => {
        cancelNextFocusReturnRef.current = true;
    }, []);
    const registerFallback = React.useCallback((instance: HTMLElement | null) => {
        fallbackRef.current = instance;
    }, []);
    React.useImperativeHandle(imperativeRef, () => {
        return {
            returnFocus,
            cancelNextFocusReturn,
            focusedRef,
            fallbackRef,
        };
    }, [returnFocus, cancelNextFocusReturn]);
    const value: FocusReturnContext = React.useMemo(() => ({
        focusableMounted,
        focusableUnmounted,
        notifyFocus,
        notifyBlur,
        registerFallback,
        returnFocus,
        cancelNextFocusReturn,
    }), [
        focusableMounted,
        focusableUnmounted,
        notifyFocus,
        notifyBlur,
        registerFallback,
        returnFocus,
        cancelNextFocusReturn,
    ]);
    return (<FocusReturnContextReactContext.Provider value={value}>
                {children}
            </FocusReturnContextReactContext.Provider>);
});
FocusReturnRegion.displayName = "FocusReturnRegion";
