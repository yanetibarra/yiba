import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useButtonBase } from "asana/web/ui/buttons/base/button_base";
import type { ButtonElement } from "asana/web/ui/buttons/interfaces/button_prop_types";
import { ButtonSubtlePresentation } from "asana/web/ui/buttons/presentation/button_subtle_presentation";
import { PremiumSmallIcon } from "asana/web/ui/icons/premium_small_icon";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export type SubtleUpsellButtonSize = "medium" | "large";
export interface SubtleUpsellButtonProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
    children: React.ReactNode;
    isDisabled?: boolean;
    size?: SubtleUpsellButtonSize;
    services: UiServiceSet;
}
export const SubtleUpsellButton: React.ForwardRefComponent<ButtonElement, SubtleUpsellButtonProps> = React.forwardRef<ButtonElement, SubtleUpsellButtonProps>(({ className, children, isDisabled, size, services, ...domProps }, ref) => {
    const buttonBase = useButtonBase({
        ...domProps,
        ref,
        services,
        isDisabled,
    });
    return (<ButtonSubtlePresentation {...buttonBase} icon={<PremiumSmallIcon />} sentiment="upsell" className={withHighlightSol(cx("SubtleUpsellButton", className))} isDisabled={isDisabled} size={size} services={services}>
                    {children}
                </ButtonSubtlePresentation>);
});
SubtleUpsellButton.displayName = "SubtleUpsellButton";
