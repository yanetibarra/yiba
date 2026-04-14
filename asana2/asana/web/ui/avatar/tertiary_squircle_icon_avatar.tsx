import { AriaHidden } from "asana/web/ui/a11y/aria_hidden";
import type { AvatarSize } from "asana/web/ui/avatar/helpers/avatar_shape_helpers";
import { SquircleIconAvatarTertiaryPresentation } from "asana/web/ui/avatar/presentation/squircle_icon_avatar_tertiary_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export type TertiarySquircleIconAvatarSize = Extract<AvatarSize, "sizing-16" | "sizing-20" | "sizing-24" | "sizing-28" | "sizing-36" | "sizing-48">;
export interface TertiarySquircleIconAvatarProps extends React.HTMLAttributes<HTMLDivElement> {
    size: TertiarySquircleIconAvatarSize;
    iconDefs: Record<TertiarySquircleIconAvatarSize, React.ReactElement>;
    isNavigation?: boolean;
}
export const TertiarySquircleIconAvatar: React.ForwardRefComponent<HTMLDivElement, TertiarySquircleIconAvatarProps> = pureComponent(React.forwardRef(({ className, iconDefs, size, isNavigation, ...domProps }, ref) => {
    return (<AriaHidden {...domProps} as={SquircleIconAvatarTertiaryPresentation} ref={ref} size={size} iconDefs={iconDefs} isNavigation={isNavigation} className={withHighlightSol(className)}/>);
}));
TertiarySquircleIconAvatar.displayName = "TertiarySquircleIconAvatar";
