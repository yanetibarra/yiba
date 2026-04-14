import { type ButtonBaseProps, ButtonBase } from "asana/web/ui/buttons/base/button_base";
import type { ButtonElement } from "asana/web/ui/buttons/interfaces/button_prop_types";
import { ThemeableInteractiveCardPresentation } from "asana/web/ui/card/internal/themeable_interactive_card_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface InverseCardButtonProps extends Omit<ButtonBaseProps, "isDisabled"> {
    className?: string;
}
export const InverseCardButton: React.ForwardRefComponent<ButtonElement, React.PropsWithChildren<InverseCardButtonProps>> = React.forwardRef<ButtonElement, React.PropsWithChildren<InverseCardButtonProps>>(({ className, children, ...buttonProps }, ref) => {
    return (<ThemeableInteractiveCardPresentation isSelected={false} isDisabled={false} element={<ButtonBase {...buttonProps} className={withHighlightSol(cx("InverseCardButton", className))} isDisabled={false} ref={ref}>
                        {children}
                    </ButtonBase>}/>);
});
InverseCardButton.displayName = "InverseCardButton";
