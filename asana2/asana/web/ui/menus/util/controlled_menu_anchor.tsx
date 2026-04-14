import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type { ButtonElement } from "asana/web/ui/buttons/interfaces/button_prop_types";
import type { Side, Align } from "asana/web/ui/layer_core/layer_anchor";
import { ControlledDialogAnchor } from "asana/web/ui/non_modal_dialog/controlled_dialog_anchor";
import React from "react";
export { Align, Side } from "asana/web/ui/layer_core/position/constants";
export interface ControlledMenuAnchorButtonProps extends Pick<React.HTMLAttributes<ButtonElement>, "aria-expanded" | "aria-haspopup"> {
    onClick: NonNullable<React.HTMLAttributes<ButtonElement>["onClick"]>;
    "aria-expanded": boolean;
}
export interface ControlledMenuAnchorMenuProps {
    onHide: () => void;
}
export interface ControlledMenuAnchorBaseProps {
    className?: string;
    services: UiServiceSet;
    renderMenu: (menuProps: ControlledMenuAnchorMenuProps) => React.ReactElement<{}>;
    renderButton: (buttonProps: ControlledMenuAnchorButtonProps) => React.ReactElement<{}>;
    layerSide?: Side;
    layerAlign?: Align;
    focusButton: () => void;
    onDropdownOpen?: () => void;
    onDropdownClose?: (isClosedByDropdownContents: boolean) => void;
}
export interface ControlledMenuAnchorProps extends ControlledMenuAnchorBaseProps {
    onDropdownOpen: () => void;
    onDropdownClose: (isClosedByDropdownContents: boolean) => void;
    isDropdownOpen: boolean;
}
export const ControlledMenuAnchor: React.FC<ControlledMenuAnchorProps> = ({ renderMenu, renderButton, focusButton, onDropdownOpen, onDropdownClose, isDropdownOpen, ...otherProps }) => {
    const { services } = otherProps;
    const DROPDOWN_TYPE = "menu";
    return (<ControlledDialogAnchor renderAnchor={buttonProps => renderButton({ ...buttonProps, "aria-haspopup": DROPDOWN_TYPE })} renderDialog={dialogProps => renderMenu({ ...dialogProps })} focusAnchor={focusButton} onDialogOpen={services.logger.wrapInteraction("DropdownMenuOpened", onDropdownOpen)} onDialogClose={services.logger.wrapInteraction("DropdownMenuClosed", onDropdownClose)} isDialogOpen={isDropdownOpen} {...otherProps}/>);
};
ControlledMenuAnchor.displayName = "ControlledMenuAnchor";
