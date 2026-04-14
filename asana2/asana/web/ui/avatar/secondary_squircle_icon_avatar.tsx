import { useAriaHidden } from "asana/web/ui/a11y/aria_hidden";
import type { AvatarCustomizationColor } from "asana/web/ui/avatar/helpers/avatar_color_helpers";
import type { AvatarSize } from "asana/web/ui/avatar/helpers/avatar_shape_helpers";
import { SquircleIconAvatarSecondaryPresentation, type SquircleIconAvatarSecondaryPresentationProps, } from "asana/web/ui/avatar/presentation/squircle_icon_avatar_secondary_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export type SecondarySquircleIconAvatarSize = Extract<AvatarSize, "sizing-16" | "sizing-20" | "sizing-24" | "sizing-28" | "sizing-36" | "sizing-48">;
export interface SecondarySquircleIconAvatarProps extends React.HTMLAttributes<HTMLDivElement> {
    size: SecondarySquircleIconAvatarSize;
    iconDefs: Record<SecondarySquircleIconAvatarSize, React.ReactElement>;
    color: AvatarCustomizationColor;
    isNavigation?: SquircleIconAvatarSecondaryPresentationProps["isNavigation"];
}
export const SecondarySquircleIconAvatar: React.ForwardRefComponent<HTMLDivElement, SecondarySquircleIconAvatarProps> = pureComponent(React.forwardRef<HTMLDivElement, SecondarySquircleIconAvatarProps>(({ className, iconDefs, color, size, isNavigation, ...domProps }, ref) => {
    const ariaHiddenProps = useAriaHidden({
        ...domProps,
        ref,
    });
    return (<SquircleIconAvatarSecondaryPresentation {...ariaHiddenProps} className={withHighlightSol(className)} iconDefs={iconDefs} color={color} size={size} isNavigation={isNavigation}/>);
}));
SecondarySquircleIconAvatar.displayName = "SecondarySquircleIconAvatar";
