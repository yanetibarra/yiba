import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useDisclosureState } from "asana/web/ui/disclosure/disclosure_state";
import { useTimeout } from "asana/web/ui/util/use_timeout";
import React from "react";
export type DelayedDisclosureStateProps = {
    services: UiServiceSet;
    delayShowMs?: number;
    delayHideMs?: number;
    onShow?: () => void;
    onHide?: () => void;
};
export const useDelayedDisclosureState = ({ services, delayShowMs, delayHideMs, onShow, onHide, }: DelayedDisclosureStateProps): {
    showLayer: () => void;
    hideLayer: () => void;
    showLayerImmediate: () => void;
    hideLayerImmediate: () => void;
    isOpen: boolean;
} => {
    const { timeout: visibilityChangeTimeout, clearTimeout } = useTimeout(services);
    const disclosureState = useDisclosureState();
    const { open: isOpen, show, hide } = disclosureState;
    const showLayerImmediate = React.useCallback(() => {
        clearTimeout();
        show();
        onShow?.();
    }, [show, onShow, clearTimeout]);
    const hideLayerImmediate = React.useCallback(() => {
        clearTimeout();
        hide();
        onHide?.();
    }, [hide, onHide, clearTimeout]);
    const showLayer = React.useCallback(() => {
        visibilityChangeTimeout(() => {
            showLayerImmediate();
        }, isOpen ? undefined : delayShowMs);
    }, [visibilityChangeTimeout, delayShowMs, showLayerImmediate, isOpen]);
    const hideLayer = React.useCallback(() => {
        visibilityChangeTimeout(() => {
            hideLayerImmediate();
        }, delayHideMs);
    }, [delayHideMs, hideLayerImmediate, visibilityChangeTimeout]);
    return {
        showLayer,
        hideLayer,
        hideLayerImmediate,
        showLayerImmediate,
        isOpen,
    };
};
