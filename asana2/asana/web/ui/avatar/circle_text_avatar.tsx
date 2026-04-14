import { useAriaHidden } from "asana/web/ui/a11y/aria_hidden";
import type { AvatarCustomizationColor } from "asana/web/ui/avatar/helpers/avatar_color_helpers";
import { CircleTextAvatarPrimaryPresentation, type CircleTextAvatarPrimaryPresentationProps, } from "asana/web/ui/avatar/presentation/circle_text_avatar_primary_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface CircleTextAvatarProps extends React.HTMLAttributes<HTMLDivElement> {
    size: CircleTextAvatarPrimaryPresentationProps["size"];
    children: string;
    color: AvatarCustomizationColor;
    borderSentiment?: CircleTextAvatarPrimaryPresentationProps["borderSentiment"];
    isMuted?: boolean;
}
export const CircleTextAvatar: React.ForwardRefComponent<HTMLDivElement, CircleTextAvatarProps> = pureComponent(React.forwardRef<HTMLDivElement, CircleTextAvatarProps>(({ className, children, color, size, borderSentiment, isMuted, ...domProps }, ref) => {
    const ariaHiddenProps = useAriaHidden({
        ...domProps,
        ref,
    });
    return (<CircleTextAvatarPrimaryPresentation {...ariaHiddenProps} className={withHighlightSol(className)} text={children} color={color} size={size} borderSentiment={borderSentiment} isMuted={isMuted}/>);
}));
CircleTextAvatar.displayName = "CircleTextAvatar";
