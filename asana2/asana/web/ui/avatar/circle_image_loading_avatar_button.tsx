import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type { AvatarCustomizationColor, BorderSentiment, } from "asana/web/ui/avatar/helpers/avatar_color_helpers";
import { CircleImageLoadingAvatarPresentation, type CircleImageLoadingAvatarPresentationProps, } from "asana/web/ui/avatar/presentation/circle_image_loading_avatar_presentation";
import { useButtonBase } from "asana/web/ui/buttons/base/button_base";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface CircleImageLoadingAvatarButtonProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
    size: CircleImageLoadingAvatarPresentationProps["size"];
    imgUrl: string | null;
    text: string;
    color: AvatarCustomizationColor;
    isDisabled?: boolean;
    isMuted?: boolean;
    "aria-label": string;
    borderSentiment?: BorderSentiment;
    services: UiServiceSet;
}
export const CircleImageLoadingAvatarButton: React.ForwardRefComponent<HTMLDivElement, CircleImageLoadingAvatarButtonProps> = pureComponent(React.forwardRef<HTMLDivElement, CircleImageLoadingAvatarButtonProps>(({ size, imgUrl, text, color, isDisabled, isMuted, borderSentiment, services, "aria-label": ariaLabel, ...domProps }, ref) => {
    const buttonBase = useButtonBase({
        ...domProps,
        isDisabled,
        className: withHighlightSol(domProps.className ?? ""),
        services,
        ref,
    });
    return (<CircleImageLoadingAvatarPresentation {...buttonBase} size={size} imgUrl={imgUrl} text={text} color={color} isDisabled={isDisabled} isMuted={isMuted} aria-label={ariaLabel} borderSentiment={borderSentiment} isInteractive services={services}/>);
}));
CircleImageLoadingAvatarButton.displayName = "CircleImageLoadingAvatarButton";
