import { useButtonBase } from "asana/web/ui/buttons/base/button_base";
import type { ButtonSubtlePresentationSize } from "asana/web/ui/buttons/presentation/button_subtle_presentation";
import { ButtonThemeablePresentation } from "asana/web/ui/buttons/presentation/button_themeable_presentation";
import type { SubtleButtonProps } from "asana/web/ui/buttons/subtle_button";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export type InverseSubtleButtonProps = SubtleButtonProps;
export type InverseSubtleButtonSize = ButtonSubtlePresentationSize;
export const InverseSubtleButton: React.ForwardRefComponent<HTMLDivElement, InverseSubtleButtonProps> = pureComponent(React.forwardRef<HTMLDivElement, InverseSubtleButtonProps>(({ className, children, isDisabled, isCompact, size, icon, rightIcon, services, ...domProps }, ref) => {
    const buttonBaseProps = useButtonBase({
        ...domProps,
        className: withHighlightSol(cx({ "InverseSubtleButton--isCompact": !!isCompact }, "InverseSubtleButton", className)),
        ref,
        services,
        isDisabled,
    });
    return (<ButtonThemeablePresentation {...buttonBaseProps} size={size} isDisabled={isDisabled} icon={icon} rightIcon={rightIcon} services={services}>
                    {children}
                </ButtonThemeablePresentation>);
}));
InverseSubtleButton.displayName = "InverseSubtleButton";
