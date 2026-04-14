import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import * as ColorHelpers from "asana/web/ui/colors/color_helpers";
import { InaccessibleHoverAnchor } from "asana/web/ui/layer_core/inaccessible_hover_anchor";
import { Pill } from "asana/web/ui/pills/pill";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { Tooltip } from "asana/web/ui/tooltip/tooltip";
import React from "react";
export interface OverflowPillWithTooltipProps {
    className?: string;
    overflowLabels: string[];
    services: UiServiceSet;
}
export const OverflowPillWithTooltip: React.FC<OverflowPillWithTooltipProps> = ({ className, overflowLabels, services, }) => {
    return (<InaccessibleHoverAnchor anchorRef={null} key={overflowLabels.length + overflowLabels[0]!} layer={<Tooltip services={services}>
                    {overflowLabels.map(name => (<div key={name}>{name}</div>))}
                </Tooltip>} services={services}>
            <span className={withHighlightSol(className)}>
                <Pill color={ColorHelpers.colorStyles.None} services={services}>
                    {services.localization.tx("+{count}[additional amount]", {
            count: overflowLabels.length,
        })}
                </Pill>
            </span>
        </InaccessibleHoverAnchor>);
};
OverflowPillWithTooltip.displayName = "OverflowPillWithTooltip";
