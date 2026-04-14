import { ThemeableInteractiveCardPresentation } from "asana/web/ui/card/internal/themeable_interactive_card_presentation";
import { type LinkBaseProps, LinkBase } from "asana/web/ui/link/link_base";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface LinkCardProps extends LinkBaseProps {
    className?: string;
    children?: React.ReactNode;
}
export const LinkCard: React.FC<LinkCardProps> = ({ className, children, ...linkProps }) => {
    return (<ThemeableInteractiveCardPresentation isSelected={false} isDisabled={false} element={<LinkBase {...linkProps} className={withHighlightSol(cx("LinkCard", className))}>
                    {children}
                </LinkBase>}/>);
};
LinkCard.displayName = "LinkCard";
