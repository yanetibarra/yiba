import { type AvatarCustomizationColor, styleNameForAvatarCustomizationColor, } from "asana/web/ui/avatar/helpers/avatar_color_helpers";
import type { IconAvatarSize, PrimaryIconDefs, } from "asana/web/ui/avatar/helpers/avatar_icon_helpers";
import { SquircleAvatarThemeablePresentation, type SquircleAvatarThemeablePresentationOptions, } from "asana/web/ui/avatar/presentation/squircle_avatar_themeable_presentation";
import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesAs, TypesProps } from "asana/web/ui/base/types";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { cx } from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface SquircleIconAvatarPrimaryPresentationOptions<T extends TypesAs = "div"> extends Omit<SquircleAvatarThemeablePresentationOptions<T>, "imgUrl"> {
    size: IconAvatarSize;
    color: AvatarCustomizationColor;
    iconDefs: PrimaryIconDefs;
    isInteractive?: boolean;
}
export type SquircleIconAvatarPrimaryPresentationProps<T extends TypesAs = "div"> = TypesProps<SquircleIconAvatarPrimaryPresentationOptions<T>>;
export const SquircleIconAvatarPrimaryPresentation: Types<SquircleIconAvatarPrimaryPresentationOptions<"div">> = pureComponent(createComponent<SquircleIconAvatarPrimaryPresentationOptions>(({ className, iconDefs, size, color, isInteractive = false, ...props }) => {
    return (<SquircleAvatarThemeablePresentation {...props} size={size} className={withHighlightSol(cx("SquircleIconAvatarPrimaryPresentation", isInteractive && "SquircleIconAvatarPrimaryPresentation--interactive", `SquircleIconAvatarPrimaryPresentation--color${styleNameForAvatarCustomizationColor(color)}`, className), { type: "buildingBlock" })}>
                    {iconDefs[size]}
                </SquircleAvatarThemeablePresentation>);
}));
SquircleIconAvatarPrimaryPresentation.displayName = "SquircleIconAvatarPrimaryPresentation";
