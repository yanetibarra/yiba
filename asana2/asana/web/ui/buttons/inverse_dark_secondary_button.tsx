import type { ButtonElement } from "asana/web/ui/buttons/interfaces/button_prop_types";
import { type ThemeableButtonProps, ThemeableButton, } from "asana/web/ui/buttons/presentation/themeable_button";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export type InverseDarkSecondaryButtonSize = "medium" | "large";
export interface InverseDarkSecondaryButtonProps extends Omit<ThemeableButtonProps, "size"> {
    size?: InverseDarkSecondaryButtonSize;
}
export const InverseDarkSecondaryButton: React.ForwardRefComponent<ButtonElement, InverseDarkSecondaryButtonProps> = React.forwardRef<ButtonElement, InverseDarkSecondaryButtonProps>((props, ref) => {
    return (<ThemeableButton {...props} ref={ref} className={withHighlightSol(cx("InverseDarkSecondaryButton", props.className))}/>);
});
InverseDarkSecondaryButton.displayName = "InverseDarkSecondaryButton";
