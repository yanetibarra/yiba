import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { SubtleIconButton } from "asana/web/ui/buttons/icon_buttons/subtle_icon_button";
import { ChevronUpIcon } from "asana/web/ui/icons/chevron_up_icon";
import cx from "asana/web/ui/util/class_names";
import * as React from "react";
export interface ToastGroupVisibilityToggleButtonProps {
    className?: string;
    services: UiServiceSet;
    isExpanded: boolean;
    onToggleVisibility: () => void;
}
export const ToastGroupVisibilityToggleButton: React.FC<ToastGroupVisibilityToggleButtonProps> = ({ className, isExpanded, services, onToggleVisibility, }) => {
    const { tx } = services.localization;
    return (<SubtleIconButton aria-label={isExpanded ? tx("Collapse pop-up notifications") : tx("Expand pop-up notifications")} icon={<ChevronUpIcon />} className={cx({ "ToastGroupVisibilityToggleButton--expanded": isExpanded }, "ToastGroupVisibilityToggleButton", className)} onClick={onToggleVisibility} services={services}/>);
};
ToastGroupVisibilityToggleButton.displayName = "ToastGroupVisibilityToggleButton";
