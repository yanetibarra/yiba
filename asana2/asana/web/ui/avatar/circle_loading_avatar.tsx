import { AriaHidden } from "asana/web/ui/a11y/aria_hidden";
import { CircleLoadingAvatarPresentation, type CircleLoadingAvatarPresentationProps, } from "asana/web/ui/avatar/presentation/circle_loading_avatar_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface CircleLoadingAvatarProps extends React.HTMLAttributes<HTMLDivElement> {
    size: CircleLoadingAvatarPresentationProps["size"];
}
export const CircleLoadingAvatar: React.ForwardRefComponent<HTMLDivElement, CircleLoadingAvatarProps> = pureComponent(React.forwardRef<HTMLDivElement, CircleLoadingAvatarProps>(({ size, className, ...domProps }, ref) => {
    return (<AriaHidden as={CircleLoadingAvatarPresentation} {...domProps} ref={ref} size={size} className={withHighlightSol(className)}/>);
}));
CircleLoadingAvatar.displayName = "CircleLoadingAvatar";
