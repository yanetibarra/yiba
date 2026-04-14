import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useButtonBase } from "asana/web/ui/buttons/base/button_base";
import { ButtonPrimaryPresentation, type ButtonPrimaryPresentationProps, type ButtonPrimaryPresentationSize, } from "asana/web/ui/buttons/presentation/button_primary_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface PrimaryButtonProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
    children: React.ReactNode;
    isDisabled?: boolean;
    size?: PrimaryButtonSize;
    icon?: ButtonPrimaryPresentationProps["icon"];
    rightIcon?: ButtonPrimaryPresentationProps["rightIcon"];
    services: UiServiceSet;
}
export type PrimaryButtonSize = ButtonPrimaryPresentationSize;
export const PrimaryButton: React.ForwardRefComponent<HTMLDivElement, PrimaryButtonProps> = pureComponent(React.forwardRef<HTMLDivElement, PrimaryButtonProps>(({ className, children, isDisabled, size, icon, rightIcon, services, ...domProps }, ref) => {
    const buttonBase = useButtonBase({
        ...domProps,
        ref,
        services,
        isDisabled,
    });
    return (<ButtonPrimaryPresentation {...buttonBase} className={withHighlightSol(cx("PrimaryButton", className))} services={services} isDisabled={isDisabled} icon={icon} rightIcon={rightIcon} size={size}>
                        {children}
                    </ButtonPrimaryPresentation>);
}));
PrimaryButton.displayName = "PrimaryButton";
