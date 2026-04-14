import { useAriaHidden } from "asana/web/ui/a11y/aria_hidden";
import type { PlaceholderAvatarSize, PlaceholderIconDefs, } from "asana/web/ui/avatar/helpers/avatar_icon_helpers";
import { CircleAvatarPlaceholderPresentation } from "asana/web/ui/avatar/presentation/circle_avatar_placeholder_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface CircleAvatarPlaceholderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
    size: PlaceholderAvatarSize;
    iconDefs: PlaceholderIconDefs;
}
export const CircleAvatarPlaceholder: React.ForwardRefComponent<HTMLDivElement, CircleAvatarPlaceholderProps> = pureComponent(React.forwardRef<HTMLDivElement, CircleAvatarPlaceholderProps>(({ size, iconDefs, className, ...domProps }, ref) => {
    const ariaHiddenProps = useAriaHidden({
        ...domProps,
        ref,
    });
    return (<CircleAvatarPlaceholderPresentation {...ariaHiddenProps} className={withHighlightSol(className)} size={size} iconDefs={iconDefs}/>);
}));
CircleAvatarPlaceholder.displayName = "CircleAvatarPlaceholder";
