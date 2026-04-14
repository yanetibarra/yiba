import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { SingleSelectItem } from "asana/web/ui/forms/selects/select_item/single_select_item";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { Tooltip } from "asana/web/ui/tooltip/tooltip";
import { TooltipAnchor, TooltipAnchorSide, } from "asana/web/ui/tooltip/tooltip_anchor/tooltip_anchor";
import { useUniqueId } from "asana/web/ui/util/unique_id";
import React from "react";
export interface DeprecatedDisabledSingleSelectItemWithTooltipProps {
    className?: string;
    services: UiServiceSet;
    disabledReason: string;
    isSelected?: boolean;
    onShow?: () => void;
    parentFileName?: string;
}
export const DeprecatedDisabledSingleSelectItemWithTooltip: React.ForwardRefComponent<HTMLDivElement, React.PropsWithChildren<DeprecatedDisabledSingleSelectItemWithTooltipProps>> = React.forwardRef<HTMLDivElement, React.PropsWithChildren<DeprecatedDisabledSingleSelectItemWithTooltipProps>>(({ className, disabledReason, children, services, isSelected, onShow, parentFileName }, ref) => {
    const tooltipId = useUniqueId();
    return (<TooltipAnchor services={services} side={TooltipAnchorSide.Left} delayShowMs={0} layer={<Tooltip services={services} id={tooltipId} children={disabledReason}/>} onShow={onShow}>
            <SingleSelectItem aria-describedby={tooltipId} className={withHighlightSol(className, { type: "deprecated" })} isSelected={!!isSelected} services={services} isDisabled parentFileName={`DeprecatedDisabledMenuItemWithTooltip-${parentFileName}`}>
                {children}
            </SingleSelectItem>
        </TooltipAnchor>);
});
DeprecatedDisabledSingleSelectItemWithTooltip.displayName =
    "DeprecatedDisabledSingleSelectItemWithTooltip";
