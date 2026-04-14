import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useButtonBase } from "asana/web/ui/buttons/base/button_base";
import { ButtonSecondaryPresentation, type ButtonSecondaryPresentationProps, type ButtonSecondaryPresentationSize, } from "asana/web/ui/buttons/presentation/button_secondary_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import React from "react";
export interface SecondaryPrimaryDangerButtonProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
    children: React.ReactNode;
    isDisabled?: boolean;
    size?: SecondaryDangerButtonSize;
    icon?: ButtonSecondaryPresentationProps["icon"];
    services: UiServiceSet;
}
export type SecondaryDangerButtonSize = ButtonSecondaryPresentationSize;
export const SecondaryDangerButton: React.ForwardRefComponent<HTMLDivElement, SecondaryPrimaryDangerButtonProps> = React.forwardRef<HTMLDivElement, SecondaryPrimaryDangerButtonProps>(({ className, children, isDisabled, size, icon, services, ...domProps }, ref) => {
    const buttonBase = useButtonBase({
        ...domProps,
        ref,
        services,
        isDisabled,
    });
    return (<ButtonSecondaryPresentation {...buttonBase} className={withHighlightSol(className)} sentiment="danger" isDisabled={isDisabled} icon={icon} size={size} services={services}>
                {children}
            </ButtonSecondaryPresentation>);
});
SecondaryDangerButton.displayName = "SecondaryDangerButton";
