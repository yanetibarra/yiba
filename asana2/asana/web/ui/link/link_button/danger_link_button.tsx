import { type ButtonBaseProps, ButtonBase } from "asana/web/ui/buttons/base/button_base";
import type { ButtonElement } from "asana/web/ui/buttons/interfaces/button_prop_types";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface DangerLinkButtonProps extends Omit<ButtonBaseProps, "element" | "isDisabled"> {
    className?: string;
    children?: React.ReactNode;
    alwaysUnderline?: boolean;
}
export const DangerLinkButton: React.ForwardRefComponent<ButtonElement, DangerLinkButtonProps> = React.forwardRef<ButtonElement, DangerLinkButtonProps>((props, ref) => {
    const { alwaysUnderline = false, ...otherProps } = props;
    return (<ButtonBase {...otherProps} ref={ref} className={withHighlightSol(cx({ "DangerLinkButton-alwaysUnderline": alwaysUnderline }, "DangerLinkButton", props.className))} as="span" isDisabled={false}>
                {props.children}
            </ButtonBase>);
});
DangerLinkButton.displayName = "DangerLinkButton";
