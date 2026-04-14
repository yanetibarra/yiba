import { type ButtonBaseProps, ButtonBase } from "asana/web/ui/buttons/base/button_base";
import type { ButtonElement } from "asana/web/ui/buttons/interfaces/button_prop_types";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export type HiddenLinkButtonTextColor = "darkGray1" | "darkGray2" | "default";
export interface HiddenLinkButtonProps extends ButtonBaseProps {
    className?: string;
    children?: React.ReactNode;
    textColor?: HiddenLinkButtonTextColor | null;
    isDisabled?: boolean;
}
export const HiddenLinkButton: React.ForwardRefComponent<ButtonElement, HiddenLinkButtonProps> = React.forwardRef<ButtonElement, HiddenLinkButtonProps>(({ className, children, textColor = "default", isDisabled, ...buttonBaseProps }, ref) => {
    return (<ButtonBase {...buttonBaseProps} ref={ref} className={withHighlightSol(cx({
            "HiddenLinkButton--isDisabled": !!isDisabled,
            "HiddenLinkButton--isEnabled": !isDisabled,
        }, "HiddenLinkButton", `HiddenLinkButton--${textColor}`, className))} as="span" isDisabled={isDisabled}>
                    {children}
                </ButtonBase>);
});
HiddenLinkButton.displayName = "HiddenLinkButton";
