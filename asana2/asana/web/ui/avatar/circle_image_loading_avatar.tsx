import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useAriaHidden } from "asana/web/ui/a11y/aria_hidden";
import type { AvatarCustomizationColor, BorderSentiment, } from "asana/web/ui/avatar/helpers/avatar_color_helpers";
import { CircleImageLoadingAvatarPresentation, type CircleImageLoadingAvatarPresentationProps, } from "asana/web/ui/avatar/presentation/circle_image_loading_avatar_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export type CircleImageLoadingAvatarOptions = {
    size: CircleImageLoadingAvatarPresentationProps["size"];
    imgUrl: string | null;
    text: string;
    color: AvatarCustomizationColor;
    isMuted?: boolean;
    borderSentiment?: BorderSentiment;
};
export type CircleImageLoadingAvatarProps = {
    services: UiServiceSet;
} & Omit<React.HTMLAttributes<HTMLDivElement>, "children"> & CircleImageLoadingAvatarOptions;
export const CircleImageLoadingAvatar: React.ForwardRefComponent<HTMLDivElement, CircleImageLoadingAvatarProps> = pureComponent(React.forwardRef<HTMLDivElement, CircleImageLoadingAvatarProps>(({ className, size, imgUrl, text, color, isMuted, borderSentiment, services, ...domProps }, ref) => {
    const ariaHiddenProps = useAriaHidden({
        ...domProps,
        ref,
    });
    return (<CircleImageLoadingAvatarPresentation {...ariaHiddenProps} className={withHighlightSol(className)} size={size} imgUrl={imgUrl} text={text} color={color} isMuted={isMuted} borderSentiment={borderSentiment} services={services}/>);
}));
CircleImageLoadingAvatar.displayName = "CircleImageLoadingAvatar";
