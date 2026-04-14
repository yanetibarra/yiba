import type { ButtonElement } from "asana/web/ui/buttons/interfaces/button_prop_types";
import { type ThemeableIconButtonProps, ThemeableIconButton, } from "asana/web/ui/buttons/presentation/themeable_icon_button";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export type ShroudedIconButtonSize = "medium" | "large";
export interface ShroudedIconButtonProps extends ThemeableIconButtonProps {
    size?: ShroudedIconButtonSize;
}
export const ShroudedIconButton: React.ForwardRefComponent<ButtonElement, ShroudedIconButtonProps> = React.forwardRef<ButtonElement, ShroudedIconButtonProps>((props, ref) => {
    return (<ThemeableIconButton {...props} className={withHighlightSol(cx("ShroudedIconButton", props.className))} ref={ref}/>);
});
ShroudedIconButton.displayName = "ShroudedIconButton";
