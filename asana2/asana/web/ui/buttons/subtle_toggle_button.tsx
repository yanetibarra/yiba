import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useButtonBase } from "asana/web/ui/buttons/base/button_base";
import { ButtonThemeablePresentation, type ButtonThemeablePresentationProps, } from "asana/web/ui/buttons/presentation/button_themeable_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export type SubtleToggleButtonSize = "small" | "medium" | "large";
export interface SubtleToggleButtonProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
    children: React.ReactNode;
    isDisabled?: boolean;
    isPressed: boolean;
    size?: SubtleToggleButtonSize;
    icon?: ButtonThemeablePresentationProps["icon"];
    rightIcon?: ButtonThemeablePresentationProps["rightIcon"];
    services: UiServiceSet;
}
export const SubtleToggleButton: React.ForwardRefComponent<HTMLDivElement, SubtleToggleButtonProps> = React.forwardRef<HTMLDivElement, SubtleToggleButtonProps>(({ className, services, isDisabled, isPressed, children, size, icon, rightIcon, ...domProps }, ref) => {
    const buttonBaseProps = useButtonBase({
        ...domProps,
        isDisabled,
        className: withHighlightSol(cx({
            "SubtleToggleButton--isPressed": isPressed,
            "SubtleToggleButton--isNotPressed": !isPressed,
        }, "SubtleToggleButton", className)),
        ref,
        services,
    });
    return (<ButtonThemeablePresentation aria-pressed={isPressed} {...buttonBaseProps} isExpanded={!!buttonBaseProps["aria-expanded"]} services={services} isDisabled={isDisabled} size={size} icon={icon} rightIcon={rightIcon}>
                {children}
            </ButtonThemeablePresentation>);
});
SubtleToggleButton.displayName = "SubtleToggleButton";
