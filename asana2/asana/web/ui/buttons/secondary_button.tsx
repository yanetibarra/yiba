import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useButtonBase } from "asana/web/ui/buttons/base/button_base";
import { ButtonSecondaryPresentation, type ButtonSecondaryPresentationProps, type ButtonSecondaryPresentationSize, } from "asana/web/ui/buttons/presentation/button_secondary_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface SecondaryButtonProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
    children: React.ReactNode;
    isDisabled?: boolean;
    size?: SecondaryButtonSize;
    icon?: ButtonSecondaryPresentationProps["icon"];
    rightIcon?: ButtonSecondaryPresentationProps["rightIcon"];
    services: UiServiceSet;
}
export type SecondaryButtonSize = ButtonSecondaryPresentationSize;
export const SecondaryButton: React.ForwardRefComponent<HTMLDivElement, SecondaryButtonProps> = React.forwardRef<HTMLDivElement, SecondaryButtonProps>(({ className, children, isDisabled, size, icon, rightIcon, services, ...domProps }, ref) => {
    const buttonBase = useButtonBase({
        ...domProps,
        ref,
        services,
        isDisabled,
    });
    return (<ButtonSecondaryPresentation {...buttonBase} className={withHighlightSol(cx("SecondaryButton", className))} isDisabled={isDisabled} icon={icon} rightIcon={rightIcon} size={size} services={services}>
                    {children}
                </ButtonSecondaryPresentation>);
});
SecondaryButton.displayName = "SecondaryButton";
