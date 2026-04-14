import { type AvatarCustomizationColor, styleNameForAvatarCustomizationColor, } from "asana/web/ui/avatar/helpers/avatar_color_helpers";
import type { AvatarSize } from "asana/web/ui/avatar/helpers/avatar_shape_helpers";
import { CircleAvatarThemeablePresentation, type CircleAvatarThemeablePresentationOptions, } from "asana/web/ui/avatar/presentation/circle_avatar_themeable_presentation";
import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesAs, TypesProps } from "asana/web/ui/base/types";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { cx } from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface CircleIconAvatarPrimaryPresentationOptions<T extends TypesAs = "div"> extends Omit<CircleAvatarThemeablePresentationOptions<T>, "imgUrl"> {
    size: AvatarSize;
    color: AvatarCustomizationColor;
    iconDefs: Record<AvatarSize, React.ReactElement | null>;
    isInteractive?: boolean;
}
export type CircleIconAvatarPrimaryPresentationProps<T extends TypesAs = "div"> = TypesProps<CircleIconAvatarPrimaryPresentationOptions<T>>;
export const CircleIconAvatarPrimaryPresentation: Types<CircleIconAvatarPrimaryPresentationOptions<"div">> = pureComponent(createComponent<CircleIconAvatarPrimaryPresentationOptions>(({ className, iconDefs, size, color, isInteractive = false, ...props }) => {
    return (<CircleAvatarThemeablePresentation {...props} size={size} className={withHighlightSol(cx("CircleIconAvatarPrimaryPresentation", isInteractive && "CircleIconAvatarPrimaryPresentation--interactive", `CircleIconAvatarPrimaryPresentation--color${styleNameForAvatarCustomizationColor(color)}`, className), { type: "buildingBlock" })}>
                    {iconDefs[size]}
                </CircleAvatarThemeablePresentation>);
}));
CircleIconAvatarPrimaryPresentation.displayName = "CircleIconAvatarPrimaryPresentation";
