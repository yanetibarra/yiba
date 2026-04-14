import type { ButtonElement } from "asana/web/ui/buttons/interfaces/button_prop_types";
import { type ThemeableIconButtonProps, ThemeableIconButton, } from "asana/web/ui/buttons/presentation/themeable_icon_button";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export type SubtleIconToggleButtonSize = "small" | "medium" | "large";
export interface SubtleIconToggleButtonProps extends Omit<ThemeableIconButtonProps, "size"> {
    className?: string;
    size?: SubtleIconToggleButtonSize;
    isPressed: boolean;
    isInverse?: boolean;
}
export const SubtleIconToggleButton: React.ForwardRefComponent<ButtonElement, SubtleIconToggleButtonProps> = pureComponent(React.forwardRef<ButtonElement, SubtleIconToggleButtonProps>(({ className, isPressed, isInverse, ...ThemeableIconButtonProps }, ref) => {
    return (<ThemeableIconButton aria-pressed={isPressed} {...ThemeableIconButtonProps} ref={ref} className={withHighlightSol(cx({
            "SubtleIconToggleButton--isPressed": isPressed,
            "SubtleIconToggleButton--isNotPressed": !isPressed,
            "SubtleIconToggleButton--standardTheme": !isInverse,
            "SubtleIconToggleButton--inverseTheme": !!isInverse,
        }, "SubtleIconToggleButton", className))}/>);
}));
SubtleIconToggleButton.displayName = "SubtleIconToggleButton";
