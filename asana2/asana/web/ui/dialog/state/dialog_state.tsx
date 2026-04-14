import type { DisclosureStateProps, DisclosureStateState, } from "asana/web/ui/disclosure/disclosure_state";
import { useDisclosureState } from "asana/web/ui/disclosure/disclosure_state";
import { useEffectOnce } from "asana/web/ui/util/use_effect_once";
import React from "react";
export interface DialogState extends DisclosureStateState {
}
export interface DialogStateOptions extends Omit<DisclosureStateProps, "setOpen"> {
    onClose?: () => void;
    onOpen?: () => void;
    defaultOpen?: DisclosureStateProps["defaultOpen"] | boolean;
}
export function useDialogState({ onOpen, onClose, defaultOpen, ...options }: DialogStateOptions = {}): DialogState {
    useEffectOnce(() => {
        if (defaultOpen) {
            onOpen?.();
        }
    });
    const setOpen = React.useCallback((open: boolean) => {
        if (open) {
            onOpen?.();
        }
        else {
            onClose?.();
        }
    }, [onOpen, onClose]);
    const state = useDisclosureState({
        ...options,
        defaultOpen,
        setOpen,
    });
    return state;
}
