import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type { Align } from "asana/web/ui/layer_core/layer_anchor";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { TooltipBase } from "asana/web/ui/tooltip/tooltip_base";
import { TooltipPresentation } from "asana/web/ui/tooltip/tooltip_presentation";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export type TooltipAlign = Align.Start | Align.Middle | Align.End;
export interface TooltipProps {
    className?: string;
    id?: string;
    children: React.ReactNode;
    services: UiServiceSet;
}
export const Tooltip: React.FC<TooltipProps> = pureComponent(({ className, id, children, services }) => {
    return (<TooltipBase className={withHighlightSol(className)} id={id} as={TooltipPresentation}>
                {children}
            </TooltipBase>);
});
Tooltip.displayName = "Tooltip";
