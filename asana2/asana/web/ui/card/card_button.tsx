import { type ButtonBaseProps, ButtonBase } from "asana/web/ui/buttons/base/button_base";
import type { ButtonElement } from "asana/web/ui/buttons/interfaces/button_prop_types";
import { ThemeableInteractiveCardPresentation } from "asana/web/ui/card/internal/themeable_interactive_card_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface CardButtonProps extends ButtonBaseProps {
    className?: string;
    isDisabled?: boolean;
    isActive?: boolean;
    isInvalid?: boolean;
}
export const CardButton: React.ForwardRefComponent<ButtonElement, React.PropsWithChildren<CardButtonProps>> = React.forwardRef<ButtonElement, React.PropsWithChildren<CardButtonProps>>(({ isActive, isDisabled, isInvalid, className, children, ...buttonProps }, ref) => {
    return (<ThemeableInteractiveCardPresentation isSelected={false} isDisabled={!!isDisabled} isActive={!!isActive} isInvalid={isInvalid} element={<ButtonBase {...buttonProps} className={withHighlightSol(cx("CardButton", className))} ref={ref} isDisabled={!!isDisabled}>
                        {children}
                    </ButtonBase>}/>);
});
CardButton.displayName = "CardButton";
