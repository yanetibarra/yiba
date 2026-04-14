import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type { ButtonElement } from "asana/web/ui/buttons/interfaces/button_prop_types";
import type { Side, Align } from "asana/web/ui/layer_core/layer_anchor";
import { ControlledDialogAnchor } from "asana/web/ui/non_modal_dialog/controlled_dialog_anchor";
import React from "react";
export { Align, Side } from "asana/web/ui/layer_core/position/constants";
export interface ControlledSelectAnchorButtonProps extends Pick<React.HTMLAttributes<ButtonElement>, "aria-expanded" | "aria-haspopup"> {
    onClick: NonNullable<React.HTMLAttributes<ButtonElement>["onClick"]>;
    "aria-expanded": boolean;
}
export interface ControlledSelectAnchorSelectProps {
    onHide: () => void;
}
export interface ControlledSelectAnchorBaseProps {
    className?: string;
    services: UiServiceSet;
    renderSelect: (selectProps: ControlledSelectAnchorSelectProps) => React.ReactElement<{}>;
    renderButton: (buttonProps: ControlledSelectAnchorButtonProps) => React.ReactElement<{}>;
    layerSide?: Side;
    layerAlign?: Align;
    focusButton: () => void;
    onDropdownOpen?: () => void;
    onDropdownClose?: (isClosedByDropdownContents: boolean) => void;
}
export interface ControlledSelectAnchorProps extends ControlledSelectAnchorBaseProps {
    onDropdownOpen: () => void;
    onDropdownClose: (isClosedByDropdownContents: boolean) => void;
    isDropdownOpen: boolean;
}
export const ControlledSelectAnchor: React.FC<ControlledSelectAnchorProps> = ({ renderSelect, renderButton, focusButton, onDropdownOpen, onDropdownClose, isDropdownOpen, ...otherProps }) => {
    const { services } = otherProps;
    const DROPDOWN_TYPE = "listbox";
    return (<ControlledDialogAnchor renderAnchor={buttonProps => renderButton({ ...buttonProps, "aria-haspopup": DROPDOWN_TYPE })} renderDialog={dialogProps => renderSelect({ ...dialogProps })} focusAnchor={focusButton} onDialogOpen={services.logger.wrapInteraction("DropdownMenuOpened", onDropdownOpen)} onDialogClose={services.logger.wrapInteraction("DropdownMenuClosed", onDropdownClose)} isDialogOpen={isDropdownOpen} {...otherProps}/>);
};
ControlledSelectAnchor.displayName = "ControlledSelectAnchor";
