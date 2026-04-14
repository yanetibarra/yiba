import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useButtonBase } from "asana/web/ui/buttons/base/button_base";
import { ButtonPrimaryPresentation, type ButtonPrimaryPresentationProps, type ButtonPrimaryPresentationSize, } from "asana/web/ui/buttons/presentation/button_primary_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import React from "react";
export interface PrimaryDangerButtonProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    isDisabled?: boolean;
    size?: PrimaryDangerButtonSize;
    icon?: ButtonPrimaryPresentationProps["icon"];
    services: UiServiceSet;
}
export type PrimaryDangerButtonSize = ButtonPrimaryPresentationSize;
export const PrimaryDangerButton: React.ForwardRefComponent<HTMLDivElement, PrimaryDangerButtonProps> = React.forwardRef<HTMLDivElement, PrimaryDangerButtonProps>(({ children, isDisabled, size, icon, services, ...domProps }, ref) => {
    const buttonBase = useButtonBase({
        ...domProps,
        className: withHighlightSol(domProps.className ?? ""),
        ref,
        services,
        isDisabled,
    });
    return (<ButtonPrimaryPresentation {...buttonBase} sentiment="danger-strong" services={services} isDisabled={isDisabled} icon={icon} size={size}>
                {children}
            </ButtonPrimaryPresentation>);
});
PrimaryDangerButton.displayName = "PrimaryDangerButton";
