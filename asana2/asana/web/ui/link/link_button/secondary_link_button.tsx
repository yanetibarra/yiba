import { type ButtonBaseProps, ButtonBase } from "asana/web/ui/buttons/base/button_base";
import type { ButtonElement } from "asana/web/ui/buttons/interfaces/button_prop_types";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface SecondaryLinkButtonProps extends Omit<ButtonBaseProps, "element" | "isDisabled"> {
    className?: string;
    isInverse?: boolean;
    children?: React.ReactNode;
}
export const SecondaryLinkButton: React.ForwardRefComponent<ButtonElement, SecondaryLinkButtonProps> = React.forwardRef<ButtonElement, SecondaryLinkButtonProps>(({ className, isInverse, children, ...buttonBaseProps }, ref) => {
    return (<ButtonBase {...buttonBaseProps} ref={ref} className={withHighlightSol(cx({
            "SecondaryLinkButton--standardTheme": !isInverse,
            "SecondaryLinkButton--inverseTheme": !!isInverse,
        }, className, "SecondaryLinkButton"))} as="span" isDisabled={false}>
                {children}
            </ButtonBase>);
});
SecondaryLinkButton.displayName = "SecondaryLinkButton";
