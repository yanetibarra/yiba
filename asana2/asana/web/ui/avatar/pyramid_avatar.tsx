import { useAriaHidden } from "asana/web/ui/a11y/aria_hidden";
import { PyramidAvatarPresentation, type PyramidAvatarPresentationProps, } from "asana/web/ui/avatar/presentation/pyramid_avatar_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface PyramidAvatarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
    size: PyramidAvatarPresentationProps["size"];
    color: PyramidAvatarPresentationProps["color"];
}
export const PyramidAvatar: React.ForwardRefComponent<HTMLDivElement, PyramidAvatarProps> = pureComponent(React.forwardRef<HTMLDivElement, PyramidAvatarProps>(({ className, size, color, ...domProps }, ref) => {
    const { children: _, ...ariaHiddenProps } = useAriaHidden({
        ...domProps,
        ref,
    });
    return (<PyramidAvatarPresentation {...ariaHiddenProps} className={withHighlightSol(className)} size={size} color={color}/>);
}));
PyramidAvatar.displayName = "PyramidAvatar";
