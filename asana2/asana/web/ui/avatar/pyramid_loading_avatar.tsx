import { AriaHidden } from "asana/web/ui/a11y/aria_hidden";
import { PyramidLoadingAvatarPresentation, type PyramidLoadingAvatarPresentationProps, } from "asana/web/ui/avatar/presentation/pyramid_loading_avatar_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface PyramidLoadingAvatarProps extends React.HTMLAttributes<HTMLDivElement> {
    size: PyramidLoadingAvatarPresentationProps["size"];
}
export const PyramidLoadingAvatar: React.ForwardRefComponent<HTMLDivElement, PyramidLoadingAvatarProps> = pureComponent(React.forwardRef<HTMLDivElement, PyramidLoadingAvatarProps>(({ size, className, ...domProps }, ref) => {
    return (<AriaHidden as={PyramidLoadingAvatarPresentation} {...domProps} ref={ref} size={size} className={withHighlightSol(className)}/>);
}));
PyramidLoadingAvatar.displayName = "PyramidLoadingAvatar";
