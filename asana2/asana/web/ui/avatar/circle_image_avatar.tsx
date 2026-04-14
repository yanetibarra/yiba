import { useAriaHidden } from "asana/web/ui/a11y/aria_hidden";
import { CircleImageAvatarPresentation, type CircleImageAvatarPresentationProps, } from "asana/web/ui/avatar/presentation/circle_image_avatar_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface CircleImageAvatarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
    imgUrl: string;
    size: CircleImageAvatarPresentationProps["size"];
    borderSentiment?: CircleImageAvatarPresentationProps["borderSentiment"];
    color: CircleImageAvatarPresentationProps["color"];
    isMuted?: boolean;
}
export const CircleImageAvatar: React.ForwardRefComponent<HTMLDivElement, CircleImageAvatarProps> = pureComponent(React.forwardRef<HTMLDivElement, CircleImageAvatarProps>(({ className, imgUrl, size, borderSentiment, color, isMuted, ...domProps }, ref) => {
    const ariaHiddenProps = useAriaHidden({
        ...domProps,
        ref,
    });
    return (<CircleImageAvatarPresentation {...ariaHiddenProps} className={withHighlightSol(className)} imgUrl={imgUrl} size={size} borderSentiment={borderSentiment} color={color} isMuted={isMuted}/>);
}));
CircleImageAvatar.displayName = "CircleImageAvatar";
