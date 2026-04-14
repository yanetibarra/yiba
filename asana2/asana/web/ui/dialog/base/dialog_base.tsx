import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { Base } from "asana/web/ui/base/base";
import { createComponent, createHook } from "asana/web/ui/base/system";
import type { TypesAs, TypesProps, Types, TypesHook, TypesHTMLProps, } from "asana/web/ui/base/types";
import type { DialogState } from "asana/web/ui/dialog/state/dialog_state";
import type { DisclosureOptions } from "asana/web/ui/disclosure/disclosure";
import { useDisclosureContent } from "asana/web/ui/disclosure/disclosure_content";
import { useEventOutsideListener } from "asana/web/ui/events/event_outside_listener";
import useFocusTrap from "asana/web/ui/focus_trap/use_focus_trap";
import { mergeRefs } from "asana/web/ui/util/merge_refs";
import React from "react";
type DefaultElement = "div";
export interface DialogBaseOptions<T extends TypesAs = DefaultElement> extends Omit<DisclosureOptions<T>, "state"> {
    isModal?: boolean;
    ignoreClickOutside?: (event: Event) => boolean;
    state: DialogState;
    services: UiServiceSet;
}
export type DialogBaseProps<T extends TypesAs = DefaultElement> = TypesProps<DialogBaseOptions<T>>;
export const useDialogBase: TypesHook<DialogBaseOptions> = createHook<DialogBaseOptions>(({ isModal = false, ignoreClickOutside, ref: refProp, state, services, ...props }) => {
    const focusTrapRef: React.RefCallback<HTMLElement> = useFocusTrap({
        services,
    });
    const dialogRef = React.useRef<HTMLElement | null>(null);
    useEventOutsideListener({
        eventName: "mousedown",
        isEnabled: state.open,
        onEventOutside: event => {
            if (ignoreClickOutside?.(event)) {
                return;
            }
            state.hide();
        },
        services,
        elementRef: dialogRef,
    });
    const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
        props.onKeyDown?.(event);
        if (event.defaultPrevented) {
            return;
        }
        if (event.key === "Escape") {
            event.preventDefault();
            state.hide();
        }
    };
    const attrs: TypesHTMLProps<DialogBaseOptions> = {
        ...props,
        role: "dialog",
        ref: mergeRefs([focusTrapRef, dialogRef, refProp]),
        onKeyDown: handleKeyDown,
        "aria-modal": props["aria-modal"] ?? isModal,
    };
    return useDisclosureContent({ state, ...attrs });
});
export const DialogBase: Types<DialogBaseOptions> = createComponent<DialogBaseOptions>((props: DialogBaseProps) => {
    const dialogProps = useDialogBase(props);
    return <Base {...dialogProps}/>;
});
