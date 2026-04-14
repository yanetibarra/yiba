import { useButtonBase } from "asana/web/ui/buttons/base/button_base";
import { ButtonThemeablePresentation } from "asana/web/ui/buttons/presentation/button_themeable_presentation";
import type { SubtleToggleButtonProps } from "asana/web/ui/buttons/subtle_toggle_button";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export type InverseSubtleToggleButtonProps = SubtleToggleButtonProps;
export const InverseSubtleToggleButton: React.ForwardRefComponent<HTMLDivElement, InverseSubtleToggleButtonProps> = React.forwardRef<HTMLDivElement, InverseSubtleToggleButtonProps>(({ className, services, isDisabled, isPressed, children, size, icon, rightIcon, ...domProps }, ref) => {
    const buttonBaseProps = useButtonBase({
        ...domProps,
        className: withHighlightSol(cx({
            "InverseSubtleToggleButton--isPressed": isPressed,
            "InverseSubtleToggleButton--isNotPressed": !isPressed,
        }, "InverseSubtleToggleButton", className)),
        isDisabled,
        ref,
        services,
    });
    return (<ButtonThemeablePresentation aria-pressed={isPressed} {...buttonBaseProps} isExpanded={!!buttonBaseProps["aria-expanded"]} services={services} isDisabled={isDisabled} icon={icon} rightIcon={rightIcon} size={size}>
                {children}
            </ButtonThemeablePresentation>);
});
InverseSubtleToggleButton.displayName = "InverseSubtleToggleButton";
