import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { SubtleIconButton } from "asana/web/ui/buttons/icon_buttons/subtle_icon_button";
import type { ButtonElement } from "asana/web/ui/buttons/interfaces/button_prop_types";
import { XIcon } from "asana/web/ui/icons/x_icon";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import React from "react";
export interface ModalHeaderCloseButtonProps {
    className?: string;
    isLoading: boolean;
    onClick: React.MouseEventHandler;
    services: UiServiceSet;
    isInverted?: boolean;
}
export const ModalHeaderCloseButton: React.ForwardRefComponent<ButtonElement, ModalHeaderCloseButtonProps> = React.forwardRef(({ className, services, isLoading, onClick, isInverted }, ref) => {
    return (<SubtleIconButton ref={ref} className={withHighlightSol(className)} isInverse={isInverted} aria-label={services.localization.tx("Close this dialog")} icon={<XIcon />} isDisabled={isLoading} onClick={onClick} services={services}/>);
});
ModalHeaderCloseButton.displayName = "ModalHeaderCloseButton";
