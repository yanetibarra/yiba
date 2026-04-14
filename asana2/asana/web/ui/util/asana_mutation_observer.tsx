import React from "react";
type Props = {
    targetElement: Element | null | undefined;
    callback: MutationCallback;
    options: MutationObserverInit;
};
function hasMutationObserver(): boolean {
    try {
        MutationObserver;
    }
    catch {
        return false;
    }
    return true;
}
export function useAsanaMutationObserver(targetElement: Element | null | undefined, callback: MutationCallback, options: MutationObserverInit = {}): void {
    const observer = React.useRef<MutationObserver | null>();
    React.useLayoutEffect(() => {
        if (!targetElement) {
            return;
        }
        if (!hasMutationObserver()) {
            return;
        }
        observer.current = new MutationObserver(callback);
        observer.current?.observe(targetElement, options);
        return () => {
            if (!observer.current) {
                return;
            }
            observer.current.disconnect();
            observer.current = null;
        };
    }, [targetElement]);
    return;
}
export const AsanaMutationObserver: React.FC<Props> = ({ targetElement, callback, options = {}, }) => {
    useAsanaMutationObserver(targetElement, callback, options);
    return null;
};
AsanaMutationObserver.displayName = "AsanaMutationObserver";
