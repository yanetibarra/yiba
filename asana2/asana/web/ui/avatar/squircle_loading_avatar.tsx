import { AriaHidden } from "asana/web/ui/a11y/aria_hidden";
import { SquircleLoadingAvatarPresentation, type SquircleLoadingAvatarPresentationProps, } from "asana/web/ui/avatar/presentation/squircle_loading_avatar_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface SquircleLoadingAvatarProps extends React.HTMLAttributes<HTMLDivElement> {
    size: SquircleLoadingAvatarPresentationProps["size"];
}
export const SquircleLoadingAvatar: React.ForwardRefComponent<HTMLDivElement, SquircleLoadingAvatarProps> = pureComponent(React.forwardRef<HTMLDivElement, SquircleLoadingAvatarProps>(({ size, className, ...domProps }, ref) => {
    return (<AriaHidden as={SquircleLoadingAvatarPresentation} {...domProps} ref={ref} size={size} className={withHighlightSol(className)}/>);
}));
SquircleLoadingAvatar.displayName = "SquircleLoadingAvatar";
