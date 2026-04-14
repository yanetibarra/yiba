import type { ButtonElement } from "asana/web/ui/buttons/interfaces/button_prop_types";
import { type ThemeableIconButtonProps, ThemeableIconButton, } from "asana/web/ui/buttons/presentation/themeable_icon_button";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export type InverseDarkSubtleIconButtonSize = "medium" | "large";
export interface InverseDarkSubtleIconButtonProps extends Omit<ThemeableIconButtonProps, "size"> {
    size?: InverseDarkSubtleIconButtonSize;
}
export const InverseDarkSubtleIconButton: React.ForwardRefComponent<ButtonElement, InverseDarkSubtleIconButtonProps> = React.forwardRef<ButtonElement, InverseDarkSubtleIconButtonProps>((props, ref) => {
    return (<ThemeableIconButton {...props} ref={ref} className={withHighlightSol(cx("InverseDarkSubtleIconButton", props.className))}/>);
});
InverseDarkSubtleIconButton.displayName = "InverseDarkSubtleIconButton";
