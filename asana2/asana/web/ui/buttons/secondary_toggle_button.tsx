import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useButtonBase } from "asana/web/ui/buttons/base/button_base";
import { ButtonSecondaryTogglePresentation, type ButtonSecondaryTogglePresentationSize, type ButtonSecondaryTogglePresentationProps, } from "asana/web/ui/buttons/presentation/button_secondary_toggle_presentation";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface SecondaryToggleButtonProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
    children: React.ReactNode;
    isDisabled?: boolean;
    size?: ButtonSecondaryTogglePresentationSize;
    icon?: ButtonSecondaryTogglePresentationProps["icon"];
    isPressed?: boolean;
    services: UiServiceSet;
}
export const SecondaryToggleButton: React.ForwardRefComponent<HTMLDivElement, SecondaryToggleButtonProps> = React.forwardRef<HTMLDivElement, SecondaryToggleButtonProps>(({ className, children, isDisabled, size, icon, services, isPressed, ...domProps }, ref) => {
    const buttonBase = useButtonBase({
        ...domProps,
        ref,
        services,
        isDisabled,
    });
    return (<ButtonSecondaryTogglePresentation {...buttonBase} isExpanded={!!buttonBase["aria-expanded"]} className={cx("SecondaryToggleButton", className)} isDisabled={isDisabled} icon={icon} services={services} isPressed={isPressed} size={size}>
                {children}
            </ButtonSecondaryTogglePresentation>);
});
SecondaryToggleButton.displayName = "SecondaryToggleButton";
