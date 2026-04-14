import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useButtonBase } from "asana/web/ui/buttons/base/button_base";
import { ButtonSubtlePresentation, type ButtonSubtlePresentationProps, type ButtonSubtlePresentationSize, } from "asana/web/ui/buttons/presentation/button_subtle_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export type SubtleButtonSize = ButtonSubtlePresentationSize;
export interface SubtleButtonProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
    size?: SubtleButtonSize;
    children: React.ReactNode;
    isCompact?: boolean;
    isDisabled?: boolean;
    isExpanded?: boolean;
    icon?: ButtonSubtlePresentationProps["icon"];
    rightIcon?: ButtonSubtlePresentationProps["rightIcon"];
    services: UiServiceSet;
}
export const SubtleButton: React.ForwardRefComponent<HTMLDivElement, SubtleButtonProps> = pureComponent(React.forwardRef<HTMLDivElement, SubtleButtonProps>(({ className, icon, rightIcon, size, children, isCompact, isDisabled, isExpanded, services, ...domProps }, ref) => {
    const buttonBase = useButtonBase({
        ...domProps,
        ref,
        services,
        isDisabled,
        "aria-expanded": domProps["aria-expanded"] ?? isExpanded,
    });
    return (<ButtonSubtlePresentation {...buttonBase} className={withHighlightSol(cx({ "SubtleButton--isCompact": !!isCompact }, "SubtleButton", className))} icon={icon} rightIcon={rightIcon} size={size} isDisabled={isDisabled} isExpanded={isExpanded} services={services}>
                        {children}
                    </ButtonSubtlePresentation>);
}));
SubtleButton.displayName = "SubtleButton";
