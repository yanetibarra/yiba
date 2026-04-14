import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useButtonBase } from "asana/web/ui/buttons/base/button_base";
import { ButtonPrimaryPresentation, type ButtonPrimaryPresentationProps, type ButtonPrimaryPresentationSize, } from "asana/web/ui/buttons/presentation/button_primary_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import React from "react";
export interface PrimaryUpsellButtonProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    size?: PrimaryUpsellButtonSize;
    icon?: ButtonPrimaryPresentationProps["icon"];
    services: UiServiceSet;
}
export type PrimaryUpsellButtonSize = ButtonPrimaryPresentationSize;
export const PrimaryUpsellButton: React.ForwardRefComponent<HTMLDivElement, PrimaryUpsellButtonProps> = React.forwardRef<HTMLDivElement, PrimaryUpsellButtonProps>(({ children, size, icon, services, ...domProps }, ref) => {
    const buttonBase = useButtonBase({
        ...domProps,
        className: withHighlightSol(domProps.className ?? ""),
        ref,
        services,
    });
    return (<ButtonPrimaryPresentation {...buttonBase} sentiment="upsell-strong" services={services} icon={icon} size={size}>
                {children}
            </ButtonPrimaryPresentation>);
});
PrimaryUpsellButton.displayName = "PrimaryUpsellButton";
