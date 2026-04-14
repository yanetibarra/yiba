import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useAriaHidden } from "asana/web/ui/a11y/aria_hidden";
import type { AvatarCustomizationColor } from "asana/web/ui/avatar/helpers/avatar_color_helpers";
import type { IconAvatarSize } from "asana/web/ui/avatar/helpers/avatar_icon_helpers";
import type { PrimaryIconDefs } from "asana/web/ui/avatar/helpers/avatar_icon_helpers";
import { SquircleImageLoadingAvatarPresentation } from "asana/web/ui/avatar/presentation/squircle_image_loading_avatar_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export type SquircleImageLoadingAvatarSize = IconAvatarSize;
export type SquircleImageLoadingAvatarIconDefs = PrimaryIconDefs;
export type SquircleImageLoadingAvatarOptions = {
    size: SquircleImageLoadingAvatarSize;
    imgUrl: string | null;
    iconDefs: SquircleImageLoadingAvatarIconDefs;
    color: AvatarCustomizationColor;
    isMuted?: boolean;
};
export type SquircleImageLoadingAvatarProps = {
    services: UiServiceSet;
} & Omit<React.HTMLAttributes<HTMLDivElement>, "children"> & SquircleImageLoadingAvatarOptions;
export const SquircleImageLoadingAvatar: React.ForwardRefComponent<HTMLDivElement, SquircleImageLoadingAvatarProps> = pureComponent(React.forwardRef<HTMLDivElement, SquircleImageLoadingAvatarProps>(({ className, size, imgUrl, iconDefs, color, isMuted, services, ...domProps }, ref) => {
    const ariaHiddenProps = useAriaHidden({
        ...domProps,
        ref,
    });
    return (<SquircleImageLoadingAvatarPresentation {...ariaHiddenProps} className={withHighlightSol(className)} size={size} imgUrl={imgUrl} iconDefs={iconDefs} color={color} isMuted={isMuted} services={services}/>);
}));
SquircleImageLoadingAvatar.displayName = "SquircleImageLoadingAvatar";
