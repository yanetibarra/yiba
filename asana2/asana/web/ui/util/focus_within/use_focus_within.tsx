import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import React from "react";
interface UseFocusWithinReturnType<T> {
    isFocusedWithin: boolean;
    ref: React.RefObject<T>;
}
export const useFocusWithin = <T extends HTMLElement>(services: UiServiceSet): UseFocusWithinReturnType<T> => {
    const [isFocusedWithin, setIsFocusedWithin] = React.useState(false);
    const elementRef = React.useRef<T>(null);
    React.useEffect(() => {
        const element = elementRef.current;
        if (!element) {
            return;
        }
        const onFocusIn = (e: FocusEvent) => {
            setIsFocusedWithin(true);
        };
        const onFocusOut = (e: FocusEvent) => {
            setIsFocusedWithin(false);
        };
        element.addEventListener("focusin", onFocusIn);
        element.addEventListener("focusout", onFocusOut);
        return () => {
            element.removeEventListener("focusin", onFocusIn);
            element.removeEventListener("focusout", onFocusOut);
        };
    }, []);
    return { isFocusedWithin, ref: elementRef };
};
