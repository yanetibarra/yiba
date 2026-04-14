import { useButtonBase } from "asana/web/ui/buttons/base/button_base";
import type { ButtonSecondaryPresentationSize } from "asana/web/ui/buttons/presentation/button_secondary_presentation";
import { ButtonThemeablePresentation } from "asana/web/ui/buttons/presentation/button_themeable_presentation";
import type { SecondaryButtonProps } from "asana/web/ui/buttons/secondary_button";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export type InverseSecondaryButtonProps = SecondaryButtonProps;
export type InverseSecondaryButtonSize = ButtonSecondaryPresentationSize;
export const InverseSecondaryButton: React.ForwardRefComponent<HTMLDivElement, InverseSecondaryButtonProps> = React.forwardRef<HTMLDivElement, InverseSecondaryButtonProps>(({ className, children, isDisabled, size, icon, rightIcon, services, ...domProps }, ref) => {
    const buttonBaseProps = useButtonBase({
        ...domProps,
        className: withHighlightSol(cx("InverseSecondaryButton", className)),
        ref,
        services,
        isDisabled,
    });
    return (<ButtonThemeablePresentation {...buttonBaseProps} size={size} isDisabled={isDisabled} icon={icon} rightIcon={rightIcon} services={services}>
                {children}
            </ButtonThemeablePresentation>);
});
InverseSecondaryButton.displayName = "InverseSecondaryButton";
