import { type ButtonBaseProps, ButtonBase } from "asana/web/ui/buttons/base/button_base";
import type { ButtonElement } from "asana/web/ui/buttons/interfaces/button_prop_types";
import { ThemeableInteractiveCardPresentation } from "asana/web/ui/card/internal/themeable_interactive_card_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface PlaceholderCardButtonProps extends ButtonBaseProps {
    className?: string;
    isDisabled?: boolean;
}
export const PlaceholderCardButton: React.ForwardRefComponent<ButtonElement, React.PropsWithChildren<PlaceholderCardButtonProps>> = React.forwardRef<ButtonElement, React.PropsWithChildren<PlaceholderCardButtonProps>>(({ className, isDisabled, children, ...buttonProps }, ref) => {
    return (<ThemeableInteractiveCardPresentation isSelected={false} isDisabled={!!isDisabled} element={<ButtonBase {...buttonProps} className={withHighlightSol(cx("PlaceholderCardButton", className))} isDisabled={!!isDisabled} ref={ref}>
                        {children}
                    </ButtonBase>}/>);
});
PlaceholderCardButton.displayName = "PlaceholderCardButton";
