import { useAriaHidden } from "asana/web/ui/a11y/aria_hidden";
import type { AvatarCustomizationColor } from "asana/web/ui/avatar/helpers/avatar_color_helpers";
import { SquircleTextAvatarPresentation, type SquircleTextAvatarPresentationProps, } from "asana/web/ui/avatar/presentation/squircle_text_avatar_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface SquircleTextAvatarProps extends React.HTMLAttributes<HTMLDivElement> {
    size: SquircleTextAvatarPresentationProps["size"];
    children: string;
    color: AvatarCustomizationColor;
    isMuted?: boolean;
}
export const SquircleTextAvatar: React.ForwardRefComponent<HTMLDivElement, SquircleTextAvatarProps> = pureComponent(React.forwardRef<HTMLDivElement, SquircleTextAvatarProps>(({ className, children, color, size, isMuted, ...domProps }, ref) => {
    const ariaHiddenProps = useAriaHidden({
        ...domProps,
        ref,
    });
    return (<SquircleTextAvatarPresentation {...ariaHiddenProps} className={withHighlightSol(className)} text={children} color={color} size={size} variant="primary" isMuted={isMuted}/>);
}));
SquircleTextAvatar.displayName = "SquircleTextAvatar";
