import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { SubtleIconButton } from "asana/web/ui/buttons/icon_buttons/subtle_icon_button";
import { XIcon } from "asana/web/ui/icons/x_icon";
import { cx } from "asana/web/ui/util/class_names";
import React from "react";
export interface ToastDismissButtonProps {
    className?: string;
    onDismiss: React.MouseEventHandler<HTMLDivElement>;
    services: UiServiceSet;
}
export const ToastDismissButton: React.FC<ToastDismissButtonProps> = ({ className, onDismiss, services, }) => {
    return (<SubtleIconButton className={cx("ToastDismissButton", className)} aria-label={services.localization.tx("Close [notification]")} icon={<XIcon />} onClick={onDismiss} size="medium" services={services}/>);
};
ToastDismissButton.displayName = "ToastDismissButton";
