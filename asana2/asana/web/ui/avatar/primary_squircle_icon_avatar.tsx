import { useAriaHidden } from "asana/web/ui/a11y/aria_hidden";
import type { AvatarCustomizationColor } from "asana/web/ui/avatar/helpers/avatar_color_helpers";
import type { AvatarSize } from "asana/web/ui/avatar/helpers/avatar_shape_helpers";
import { SquircleIconAvatarPrimaryPresentation } from "asana/web/ui/avatar/presentation/squircle_icon_avatar_primary_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export type PrimarySquircleIconAvatarSize = Extract<AvatarSize, "sizing-16" | "sizing-20" | "sizing-24" | "sizing-28" | "sizing-36" | "sizing-48">;
export interface PrimarySquircleIconAvatarProps extends React.HTMLAttributes<HTMLDivElement> {
    size: PrimarySquircleIconAvatarSize;
    iconDefs: Record<Exclude<PrimarySquircleIconAvatarSize, "sizing-16">, React.ReactElement>;
    color: AvatarCustomizationColor;
    isMuted?: boolean;
}
export const PrimarySquircleIconAvatar: React.ForwardRefComponent<HTMLDivElement, PrimarySquircleIconAvatarProps> = pureComponent(React.forwardRef<HTMLDivElement, PrimarySquircleIconAvatarProps>(({ className, iconDefs, color, size, isMuted, ...domProps }, ref) => {
    const ariaHiddenProps = useAriaHidden({
        ...domProps,
        ref,
    });
    return (<SquircleIconAvatarPrimaryPresentation {...ariaHiddenProps} className={withHighlightSol(className)} isMuted={isMuted} iconDefs={{
            ...iconDefs,
            "sizing-16": null,
        }} color={color} size={size}/>);
}));
PrimarySquircleIconAvatar.displayName = "PrimarySquircleIconAvatar";
