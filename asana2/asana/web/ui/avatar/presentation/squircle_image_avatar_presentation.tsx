import { styleNameForAvatarCustomizationColor, type AvatarCustomizationColor, } from "asana/web/ui/avatar/helpers/avatar_color_helpers";
import { SquircleAvatarThemeablePresentation, type SquircleAvatarThemeablePresentationOptions, type SquircleAvatarThemeablePresentationProps, } from "asana/web/ui/avatar/presentation/squircle_avatar_themeable_presentation";
import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesAs, TypesProps } from "asana/web/ui/base/types";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { cx } from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface SquircleImageAvatarPresentationOptions<T extends TypesAs = "div"> extends SquircleAvatarThemeablePresentationOptions<T> {
    isInteractive?: boolean;
    imgUrl: NonNullable<SquircleAvatarThemeablePresentationProps["imgUrl"]>;
    color: AvatarCustomizationColor;
}
export type SquircleImageAvatarPresentationProps<T extends TypesAs = "div"> = TypesProps<SquircleImageAvatarPresentationOptions<T>>;
export const SquircleImageAvatarPresentation: Types<SquircleImageAvatarPresentationOptions<"div">> = pureComponent(createComponent<SquircleImageAvatarPresentationOptions>(({ className, isInteractive, color, ...props }) => {
    return (<SquircleAvatarThemeablePresentation {...props} className={withHighlightSol(cx("SquircleImageAvatarPresentation", `SquircleImageAvatarPresentation--color${styleNameForAvatarCustomizationColor(color)}`, isInteractive
            ? "SquircleImageAvatarPresentation--interactive"
            : undefined, className), { type: "buildingBlock" })}/>);
}));
SquircleImageAvatarPresentation.displayName = "SquircleImageAvatarPresentation";
