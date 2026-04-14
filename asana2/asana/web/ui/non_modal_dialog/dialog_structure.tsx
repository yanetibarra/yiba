import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { KeyCode } from "asana/web/ui/events/global_keyboard_shortcut";
import useFocusTrap from "asana/web/ui/focus_trap/use_focus_trap";
import { mergeRefs } from "asana/web/ui/util/merge_refs";
import React from "react";
export type DialogStructureProps = {
    onHide: () => void;
    className?: string;
    trapFocusOnMount?: boolean;
    trapFocusOnContainer?: boolean;
    services: UiServiceSet;
} & ({
    "aria-labelledby": string;
} | {
    "aria-label": string;
});
export const DialogStructure: React.ForwardRefComponent<HTMLDivElement, React.PropsWithChildren<DialogStructureProps>> = React.forwardRef<HTMLDivElement, React.PropsWithChildren<DialogStructureProps>>((props, ref) => {
    const { services, children, onHide, trapFocusOnMount = true, trapFocusOnContainer = false, ...domProps } = props;
    function handleKeyDown(event: React.KeyboardEvent) {
        if (event.keyCode === KeyCode.Escape && !event.defaultPrevented) {
            event.preventDefault();
            onHide();
        }
    }
    const focusTrapRef = useFocusTrap({
        trapOnMount: trapFocusOnMount,
        trapOnContainer: trapFocusOnContainer,
        services,
    });
    return (<div ref={mergeRefs([focusTrapRef, ref])} onKeyDown={handleKeyDown} role="dialog" tabIndex={-1} {...domProps}>
                {children}
            </div>);
});
DialogStructure.displayName = "DialogStructure";
