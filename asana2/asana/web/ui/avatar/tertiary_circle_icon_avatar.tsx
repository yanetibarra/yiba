import { AriaHidden } from "asana/web/ui/a11y/aria_hidden";
import type { IconAvatarSize } from "asana/web/ui/avatar/helpers/avatar_icon_helpers";
import type { AvatarSize } from "asana/web/ui/avatar/helpers/avatar_shape_helpers";
import { CircleIconAvatarTertiaryPresentation } from "asana/web/ui/avatar/presentation/circle_icon_avatar_tertiary_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export type TertiaryCircleIconAvatarSize = Extract<AvatarSize, "sizing-16" | "sizing-20" | "sizing-24" | "sizing-28" | "sizing-36" | "sizing-48">;
export interface TertiaryCircleIconAvatarProps extends React.HTMLAttributes<HTMLDivElement> {
    size: IconAvatarSize;
    iconDefs: Record<TertiaryCircleIconAvatarSize, React.ReactElement>;
    isNavigation?: boolean;
}
export const TertiaryCircleIconAvatar: React.ForwardRefComponent<HTMLDivElement, TertiaryCircleIconAvatarProps> = pureComponent(React.forwardRef(({ className, iconDefs, size, isNavigation, ...domProps }, ref) => {
    return (<AriaHidden {...domProps} as={CircleIconAvatarTertiaryPresentation} ref={ref} size={size} iconDefs={iconDefs} isNavigation={isNavigation} className={withHighlightSol(className)}/>);
}));
TertiaryCircleIconAvatar.displayName = "TertiaryCircleIconAvatar";
