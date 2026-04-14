import { useAriaHidden } from "asana/web/ui/a11y/aria_hidden";
import { SquircleImageAvatarPresentation, type SquircleImageAvatarPresentationProps, } from "asana/web/ui/avatar/presentation/squircle_image_avatar_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface SquircleImageAvatarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
    imgUrl: string;
    size: SquircleImageAvatarPresentationProps["size"];
    color: SquircleImageAvatarPresentationProps["color"];
    isMuted?: boolean;
}
export const SquircleImageAvatar: React.ForwardRefComponent<HTMLDivElement, SquircleImageAvatarProps> = pureComponent(React.forwardRef<HTMLDivElement, SquircleImageAvatarProps>(({ className, imgUrl, size, color, isMuted, ...domProps }, ref) => {
    const ariaHiddenProps = useAriaHidden({
        ...domProps,
        ref,
    });
    return (<SquircleImageAvatarPresentation {...ariaHiddenProps} className={withHighlightSol(className)} imgUrl={imgUrl} size={size} color={color} isMuted={isMuted}/>);
}));
SquircleImageAvatar.displayName = "SquircleImageAvatar";
