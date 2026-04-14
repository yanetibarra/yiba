import { styleNameForAvatarCustomizationColor, type AvatarCustomizationColor, } from "asana/web/ui/avatar/helpers/avatar_color_helpers";
import { PyramidAvatarThemeablePresentation, type PyramidAvatarThemeablePresentationOptions, } from "asana/web/ui/avatar/presentation/pyramid_avatar_themeable_presentation";
import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesAs, TypesProps } from "asana/web/ui/base/types";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { cx } from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface PyramidAvatarPresentationOptions<T extends TypesAs = "div"> extends Omit<PyramidAvatarThemeablePresentationOptions<T>, "imgUrl"> {
    isInteractive?: boolean;
    color: AvatarCustomizationColor;
}
export type PyramidAvatarPresentationProps<T extends TypesAs = "div"> = TypesProps<PyramidAvatarPresentationOptions<T>>;
export const PyramidAvatarPresentation: Types<PyramidAvatarPresentationOptions<"div">> = pureComponent(createComponent<PyramidAvatarPresentationOptions>(({ className, isInteractive, color, ...props }) => {
    return (<PyramidAvatarThemeablePresentation {...props} className={withHighlightSol(cx("PyramidAvatarPresentation", isInteractive
            ? "PyramidAvatarPresentation--interactive"
            : "PyramidAvatarPresentation--default", `PyramidAvatarPresentation--color${styleNameForAvatarCustomizationColor(color)}`, className), { type: "buildingBlock" })}/>);
}));
PyramidAvatarPresentation.displayName = "PyramidAvatarPresentation";
