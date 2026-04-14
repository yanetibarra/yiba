import { type AvatarCustomizationColor, styleNameForAvatarCustomizationColor, } from "asana/web/ui/avatar/helpers/avatar_color_helpers";
import type { IconAvatarSize, NonPrimaryIconDefs, } from "asana/web/ui/avatar/helpers/avatar_icon_helpers";
import { SquircleAvatarThemeablePresentation, type SquircleAvatarThemeablePresentationOptions, } from "asana/web/ui/avatar/presentation/squircle_avatar_themeable_presentation";
import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesAs, TypesProps } from "asana/web/ui/base/types";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { cx } from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface SquircleIconAvatarSecondaryPresentationOptions<T extends TypesAs = "div"> extends Omit<SquircleAvatarThemeablePresentationOptions<T>, "imgUrl"> {
    size: IconAvatarSize;
    color: AvatarCustomizationColor;
    iconDefs: NonPrimaryIconDefs;
    isNavigation?: boolean;
    isInteractive?: boolean;
}
export type SquircleIconAvatarSecondaryPresentationProps<T extends TypesAs = "div"> = TypesProps<SquircleIconAvatarSecondaryPresentationOptions<T>>;
export const SquircleIconAvatarSecondaryPresentation: Types<SquircleIconAvatarSecondaryPresentationOptions<"div">> = pureComponent(createComponent<SquircleIconAvatarSecondaryPresentationOptions>(({ className, iconDefs, size, color, isInteractive, isNavigation, ...props }) => {
    const isIconOnly = size === "sizing-16";
    return (<SquircleAvatarThemeablePresentation {...props} size={size} className={withHighlightSol(cx("SquircleIconAvatarSecondaryPresentation", `SquircleIconAvatarSecondaryPresentation--color${styleNameForAvatarCustomizationColor(color)}`, isInteractive && "SquircleIconAvatarSecondaryPresentation--interactive", isNavigation
            ? "SquircleIconAvatarSecondaryPresentation--navigation"
            : "SquircleIconAvatarSecondaryPresentation--default", isIconOnly
            ? "SquircleIconAvatarSecondaryPresentation--iconOnly"
            : "SquircleIconAvatarSecondaryPresentation--withBorder", className), { type: "buildingBlock" })}>
                    {iconDefs[size]}
                </SquircleAvatarThemeablePresentation>);
}));
SquircleIconAvatarSecondaryPresentation.displayName = "SquircleIconAvatarSecondaryPresentation";
