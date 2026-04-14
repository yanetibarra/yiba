import { AlertBase } from "asana/web/ui/a11y/alert_base";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { TooltipPresentation } from "asana/web/ui/tooltip/tooltip_presentation";
import React from "react";
export interface ToggleTipProps {
    className?: string;
    children: React.ReactNode;
}
export const ToggleTip: React.ForwardRefComponent<HTMLDivElement, ToggleTipProps> = React.forwardRef<HTMLDivElement, ToggleTipProps>(({ className, children }, ref) => {
    return (<AlertBase as={TooltipPresentation} className={withHighlightSol(className)} ref={ref}>
                {children}
            </AlertBase>);
});
ToggleTip.displayName = "ToggleTip";
