import { type ButtonBaseProps, ButtonBase } from "asana/web/ui/buttons/base/button_base";
import type { ButtonElement } from "asana/web/ui/buttons/interfaces/button_prop_types";
import { ThemeableInteractiveCardPresentation } from "asana/web/ui/card/internal/themeable_interactive_card_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface SubtleCardButtonProps extends ButtonBaseProps {
    className?: string;
    isDisabled?: boolean;
    isInvalid?: boolean;
    isExpanded?: boolean;
}
export const SubtleCardButton: React.ForwardRefComponent<ButtonElement, SubtleCardButtonProps> = React.forwardRef<ButtonElement, SubtleCardButtonProps>(({ children, className, isDisabled, isExpanded, isInvalid, ...buttonProps }, ref) => {
    return (<ThemeableInteractiveCardPresentation isSelected={false} isDisabled={!!isDisabled} isActive={!!isExpanded} element={<ButtonBase {...buttonProps} className={withHighlightSol(cx({
                "SubtleCardButton--isInvalid": !!isInvalid,
            }, "SubtleCardButton", className))} isDisabled={!!isDisabled} aria-expanded={!!isExpanded} ref={ref}>
                            {children}
                        </ButtonBase>}/>);
});
SubtleCardButton.displayName = "SubtleCardButton";
