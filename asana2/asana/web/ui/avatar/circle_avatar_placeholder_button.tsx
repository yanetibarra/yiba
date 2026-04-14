import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type { PlaceholderAvatarSize, PlaceholderIconDefs, } from "asana/web/ui/avatar/helpers/avatar_icon_helpers";
import { CircleAvatarPlaceholderPresentation } from "asana/web/ui/avatar/presentation/circle_avatar_placeholder_presentation";
import { useButtonBase } from "asana/web/ui/buttons/base/button_base";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface CircleAvatarPlaceholderButtonProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
    size: PlaceholderAvatarSize;
    iconDefs: PlaceholderIconDefs;
    isDisabled?: boolean;
    "aria-label": string;
    services: UiServiceSet;
}
export const CircleAvatarPlaceholderButton: React.ForwardRefComponent<HTMLDivElement, CircleAvatarPlaceholderButtonProps> = pureComponent(React.forwardRef<HTMLDivElement, CircleAvatarPlaceholderButtonProps>(({ size, iconDefs, isDisabled, services, "aria-label": ariaLabel, ...domProps }, ref) => {
    const buttonBase = useButtonBase({
        ...domProps,
        isDisabled,
        className: withHighlightSol(domProps.className ?? ""),
        services,
        ref,
    });
    return (<CircleAvatarPlaceholderPresentation {...buttonBase} size={size} iconDefs={iconDefs} isDisabled={isDisabled} isInteractive aria-label={ariaLabel}/>);
}));
CircleAvatarPlaceholderButton.displayName = "CircleAvatarPlaceholderButton";
