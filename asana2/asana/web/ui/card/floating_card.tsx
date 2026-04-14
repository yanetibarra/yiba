import { ThemeableCardPresentation } from "asana/web/ui/card/internal/themeable_card_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface FloatingCardProps {
    className?: string;
    children?: React.ReactNode;
}
export const FloatingCard: React.FC<FloatingCardProps> = ({ className, children }) => {
    return (<ThemeableCardPresentation element={<div className={withHighlightSol(cx("FloatingCard", className))}>{children}</div>}/>);
};
FloatingCard.displayName = "FloatingCard";
