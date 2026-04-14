import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type { AvatarCustomizationColor } from "asana/web/ui/avatar/helpers/avatar_color_helpers";
import { SquircleImageLoadingAvatarPresentation, type SquircleImageLoadingAvatarPresentationProps, } from "asana/web/ui/avatar/presentation/squircle_image_loading_avatar_presentation";
import { useButtonBase } from "asana/web/ui/buttons/base/button_base";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface SquircleImageLoadingAvatarButtonProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
    size: SquircleImageLoadingAvatarPresentationProps["size"];
    imgUrl: string | null;
    iconDefs: SquircleImageLoadingAvatarPresentationProps["iconDefs"];
    color: AvatarCustomizationColor;
    isDisabled?: boolean;
    "aria-label": string;
    isMuted?: boolean;
    services: UiServiceSet;
}
export const SquircleImageLoadingAvatarButton: React.ForwardRefComponent<HTMLDivElement, SquircleImageLoadingAvatarButtonProps> = pureComponent(React.forwardRef<HTMLDivElement, SquircleImageLoadingAvatarButtonProps>(({ size, imgUrl, iconDefs, color, isDisabled, isMuted, services, "aria-label": ariaLabel, ...domProps }, ref) => {
    const buttonBase = useButtonBase({
        ...domProps,
        isDisabled,
        className: withHighlightSol(domProps.className ?? ""),
        services,
        ref,
    });
    return (<SquircleImageLoadingAvatarPresentation {...buttonBase} size={size} imgUrl={imgUrl} iconDefs={iconDefs} color={color} isDisabled={isDisabled} isMuted={isMuted} isInteractive aria-label={ariaLabel} services={services}/>);
}));
SquircleImageLoadingAvatarButton.displayName = "SquircleImageLoadingAvatarButton";
