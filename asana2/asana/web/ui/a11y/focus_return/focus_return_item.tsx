import { FocusReturnContextReactContext } from "asana/web/ui/a11y/focus_return/focus_return_region";
import React from "react";
export type FocusReturnItemProps = {
    ref: React.RefCallback<HTMLElement>;
    onFocus: () => void;
    onBlur: () => void;
};
export const useFocusReturnItem = (): FocusReturnItemProps | null => {
    const context = React.useContext(FocusReturnContextReactContext);
    const ref = React.useRef<HTMLElement | null>(null);
    const id = React.useId();
    const contextRef = React.useRef(context);
    React.useEffect(() => {
        contextRef.current = context;
    }, [context]);
    React.useEffect(() => {
        if (!contextRef.current) {
            return;
        }
        contextRef.current.focusableMounted(id, ref);
        return () => {
            if (contextRef.current) {
                contextRef.current.focusableUnmounted(id);
            }
        };
    }, [id]);
    const onFocus = React.useCallback(() => {
        if (context) {
            context.notifyFocus(id);
        }
    }, [context, id]);
    const onBlur = React.useCallback(() => {
        if (context) {
            context.notifyBlur(id);
        }
    }, [context, id]);
    return React.useMemo(() => context
        ? {
            ref: (instance: HTMLElement | null) => {
                ref.current = instance;
            },
            onFocus,
            onBlur,
        }
        : null, [context, onFocus, onBlur]);
};
