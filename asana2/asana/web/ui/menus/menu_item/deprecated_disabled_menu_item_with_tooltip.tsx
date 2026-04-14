import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { Side } from "asana/web/ui/layer_core/inaccessible_hover_anchor";
import { DeprecatedDisabledMenuItem } from "asana/web/ui/menus/menu_item/deprecated_disabled_menu_item";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { Tooltip } from "asana/web/ui/tooltip/tooltip";
import { TooltipAnchor } from "asana/web/ui/tooltip/tooltip_anchor/tooltip_anchor";
import React from "react";
export interface DeprecatedDisabledMenuItemWithTooltipProps {
    className?: string;
    disabledReason: string;
    services: UiServiceSet;
    side?: Side;
    onShow?: () => void;
    parentFileName?: string;
}
export const DeprecatedDisabledMenuItemWithTooltip: React.ForwardRefComponent<HTMLDivElement, React.PropsWithChildren<DeprecatedDisabledMenuItemWithTooltipProps>> = React.forwardRef<HTMLDivElement, React.PropsWithChildren<DeprecatedDisabledMenuItemWithTooltipProps>>(({ className, disabledReason, children, services, side = Side.Left, onShow, parentFileName }, ref) => {
    return (<TooltipAnchor services={services} side={side} onShow={onShow} layer={<Tooltip services={services}>{disabledReason}</Tooltip>}>
                <DeprecatedDisabledMenuItem ref={ref} className={withHighlightSol(className, { type: "deprecated" })} services={services} parentFileName={`DeprecatedDisabledMenuItemWithTooltip-${parentFileName}`}>
                    {children}
                </DeprecatedDisabledMenuItem>
            </TooltipAnchor>);
});
DeprecatedDisabledMenuItemWithTooltip.displayName = "DeprecatedDisabledMenuItemWithTooltip";
