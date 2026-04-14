import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type { AvatarCustomizationColor } from "asana/web/ui/avatar/helpers/avatar_color_helpers";
import type { IconAvatarSize, NonPrimaryIconDefs, } from "asana/web/ui/avatar/helpers/avatar_icon_helpers";
import { SquircleIconAvatarSecondaryPresentation, type SquircleIconAvatarSecondaryPresentationProps, } from "asana/web/ui/avatar/presentation/squircle_icon_avatar_secondary_presentation";
import { useButtonBase } from "asana/web/ui/buttons/base/button_base";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface SecondarySquircleIconAvatarButtonProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
    size: IconAvatarSize;
    iconDefs: NonPrimaryIconDefs;
    color: AvatarCustomizationColor;
    isNavigation?: SquircleIconAvatarSecondaryPresentationProps["isNavigation"];
    isDisabled?: boolean;
    "aria-label": string;
    services: UiServiceSet;
}
export const SecondarySquircleIconAvatarButton: React.ForwardRefComponent<HTMLDivElement, SecondarySquircleIconAvatarButtonProps> = pureComponent(React.forwardRef<HTMLDivElement, SecondarySquircleIconAvatarButtonProps>(({ className, size, iconDefs, color, isNavigation, isDisabled, services, "aria-label": ariaLabel, ...domProps }, ref) => {
    const buttonBase = useButtonBase({
        ...domProps,
        isDisabled,
        services,
        ref,
    });
    return (<SquircleIconAvatarSecondaryPresentation {...buttonBase} className={withHighlightSol(className)} size={size} iconDefs={iconDefs} color={color} isDisabled={isDisabled} isNavigation={isNavigation} isInteractive aria-label={ariaLabel}/>);
}));
SecondarySquircleIconAvatarButton.displayName = "SecondarySquircleIconAvatarButton";
