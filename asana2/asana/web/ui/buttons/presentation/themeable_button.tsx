import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { type ButtonBaseProps, useButtonBase } from "asana/web/ui/buttons/base/button_base";
import type { ButtonElement } from "asana/web/ui/buttons/interfaces/button_prop_types";
import { type ButtonThemeablePresentationSize, ButtonThemeablePresentation, } from "asana/web/ui/buttons/presentation/button_themeable_presentation";
import React from "react";
export type ThemeableButtonSize = ButtonThemeablePresentationSize;
export interface ThemeableButtonProps extends Omit<ButtonBaseProps, "children"> {
    "aria-label"?: ButtonBaseProps["aria-label"];
    "aria-expanded"?: ButtonBaseProps["aria-expanded"];
    className?: string;
    children: React.ReactNode;
    icon?: React.ReactElement<{
        className?: string;
    }>;
    isDisabled?: boolean;
    rightIcon?: React.ReactElement<{
        className?: string;
    }>;
    size?: ThemeableButtonSize;
    services: UiServiceSet;
}
export const ThemeableButton: React.ForwardRefComponent<ButtonElement, ThemeableButtonProps> = React.forwardRef<ButtonElement, ThemeableButtonProps>((props, ref) => {
    const { icon, children, rightIcon, size, isDisabled, services, ...domProps } = props;
    const isExpanded = props["aria-expanded"] === true || props["aria-expanded"] === "true";
    const buttonBaseProps = useButtonBase({
        ...domProps,
        isDisabled,
        services,
        ref,
    });
    return (<ButtonThemeablePresentation {...buttonBaseProps} services={services} icon={icon} isExpanded={isExpanded} isDisabled={isDisabled} rightIcon={rightIcon} size={size}>
                {children}
            </ButtonThemeablePresentation>);
});
ThemeableButton.displayName = "ThemeableButton";
