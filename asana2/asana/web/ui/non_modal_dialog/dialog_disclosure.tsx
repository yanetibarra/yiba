import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type { ButtonElement } from "asana/web/ui/buttons/interfaces/button_prop_types";
import { useDisclosureState, type DisclosureStateProps, } from "asana/web/ui/disclosure/disclosure_state";
import { LayerAnchor, type Side, type Align } from "asana/web/ui/layer_core/layer_anchor";
import React from "react";
export { Align, Side } from "asana/web/ui/layer_core/position/constants";
export interface DisclosureProps {
    "aria-expanded": boolean;
    onClick: () => void;
    ref: React.Ref<ButtonElement>;
}
export interface DialogProps {
    onHide: () => void;
}
export interface DialogDisclosureProps {
    className?: string;
    defaultOpen?: DisclosureStateProps["defaultOpen"];
    open?: DisclosureStateProps["open"];
    setOpen?: DisclosureStateProps["setOpen"];
    renderDialog: (dialogProps: DialogProps) => React.ReactElement;
    renderDisclosure: (disclosureProps: DisclosureProps) => React.ReactElement<{
        onClick?: React.MouseEventHandler<ButtonElement>;
    }>;
    focusElementOnDialogClose?: () => void;
    layerAlign?: Align;
    layerSide?: Side;
    services: UiServiceSet;
}
export const DialogDisclosure: React.FC<DialogDisclosureProps> = ({ className, defaultOpen, open, setOpen, services, renderDisclosure, renderDialog, focusElementOnDialogClose, layerAlign, layerSide, }) => {
    const state = useDisclosureState({ defaultOpen, open, setOpen });
    return (<LayerAnchor className={className} hidesOnMouseDownOutside isLayerVisible={state.open} layerAlign={layerAlign} layerContents={renderDialog({
            onHide: () => {
                state.hide();
                const activeElement = services.document.activeElement();
                if (activeElement) {
                    (activeElement as HTMLElement).blur();
                }
                if (focusElementOnDialogClose) {
                    focusElementOnDialogClose();
                }
                else {
                    state.disclosureRef.current?.focus();
                }
            },
        })} layerSide={layerSide} onHide={state.hide} services={services} anchorRef={null}>
            {renderDisclosure({
            "aria-expanded": state.open,
            onClick: () => state.toggle(),
            ref: state.disclosureRef as any as React.Ref<ButtonElement>,
        })}
        </LayerAnchor>);
};
DialogDisclosure.displayName = "DialogDisclosure";
