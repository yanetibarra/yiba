import { ThemeableCardPresentation } from "asana/web/ui/card/internal/themeable_card_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface StaticCardProps {
    className?: string;
    isInvalid?: boolean;
}
export const StaticCard: React.ForwardRefComponent<HTMLDivElement, React.PropsWithChildren<StaticCardProps>> = React.forwardRef<HTMLDivElement, React.PropsWithChildren<StaticCardProps>>(({ className, children, isInvalid }, ref) => {
    return (<ThemeableCardPresentation element={<div className={withHighlightSol(cx("StaticCard", className))} ref={ref} data-testid="static-card">
                        {children}
                    </div>} isInvalid={isInvalid}/>);
});
StaticCard.displayName = "StaticCard";
