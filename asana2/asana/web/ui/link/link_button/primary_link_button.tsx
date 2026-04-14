import { type ButtonBaseProps, ButtonBase } from "asana/web/ui/buttons/base/button_base";
import type { ButtonElement } from "asana/web/ui/buttons/interfaces/button_prop_types";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface PrimaryLinkButtonProps extends Omit<ButtonBaseProps, "element" | "isDisabled"> {
    className?: string;
    children?: React.ReactNode;
    alwaysUnderline?: boolean;
}
export const PrimaryLinkButton: React.ForwardRefComponent<ButtonElement, PrimaryLinkButtonProps> = React.forwardRef<ButtonElement, PrimaryLinkButtonProps>((props, ref) => {
    const { alwaysUnderline = false, ...otherProps } = props;
    return (<ButtonBase {...otherProps} ref={ref} className={withHighlightSol(cx({ "PrimaryLinkButton-alwaysUnderline": alwaysUnderline }, props.className, "PrimaryLinkButton"))} as="span" isDisabled={false}>
                {props.children}
            </ButtonBase>);
});
PrimaryLinkButton.displayName = "PrimaryLinkButton";
