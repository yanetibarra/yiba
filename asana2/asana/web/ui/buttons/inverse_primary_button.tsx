import { useButtonBase } from "asana/web/ui/buttons/base/button_base";
import { ButtonThemeablePresentation } from "asana/web/ui/buttons/presentation/button_themeable_presentation";
import type { PrimaryButtonProps } from "asana/web/ui/buttons/primary_button";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export type InversePrimaryButtonProps = PrimaryButtonProps;
export const InversePrimaryButton: React.ForwardRefComponent<HTMLDivElement, InversePrimaryButtonProps> = React.forwardRef<HTMLDivElement, InversePrimaryButtonProps>(({ className, children, isDisabled, size, icon, services, ...domProps }, ref) => {
    const buttonBaseProps = useButtonBase({
        ...domProps,
        className: withHighlightSol(cx("InversePrimaryButton", className)),
        ref,
        services,
        isDisabled,
    });
    return (<ButtonThemeablePresentation {...buttonBaseProps} size={size} isDisabled={isDisabled} icon={icon} services={services}>
                {children}
            </ButtonThemeablePresentation>);
});
InversePrimaryButton.displayName = "InversePrimaryButton";
