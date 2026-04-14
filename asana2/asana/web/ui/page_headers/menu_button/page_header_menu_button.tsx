import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { SubtleIconButton, type SubtleIconButtonSize, } from "asana/web/ui/buttons/icon_buttons/subtle_icon_button";
import type { ButtonElement } from "asana/web/ui/buttons/interfaces/button_prop_types";
import { ChevronDownIcon } from "asana/web/ui/icons/chevron_down_icon";
import { ChevronDownMiniIcon } from "asana/web/ui/icons/chevron_down_mini_icon";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface PageHeaderMenuButtonProps {
    className?: string;
    isExpanded?: boolean;
    onClick?: React.ReactEventHandler;
    onKeyDown?: React.KeyboardEventHandler;
    services: UiServiceSet;
    size?: SubtleIconButtonSize;
}
export const PageHeaderMenuButton: React.ForwardRefComponent<ButtonElement, PageHeaderMenuButtonProps> = pureComponent(React.forwardRef<ButtonElement, PageHeaderMenuButtonProps>(({ className, isExpanded, onClick, onKeyDown, services, size = "small" }, ref) => {
    return (<SubtleIconButton ref={ref} aria-label={services.localization.tx("Actions [noun]")} className={withHighlightSol(cx(className, "PageHeaderMenuButton"), {
            type: "core",
        })} icon={size === "small" ? <ChevronDownMiniIcon /> : <ChevronDownIcon />} services={services} size={size} aria-expanded={isExpanded} aria-haspopup="menu" onClick={onClick} onKeyDown={onKeyDown}/>);
}));
PageHeaderMenuButton.displayName = "PageHeaderMenuButton";
