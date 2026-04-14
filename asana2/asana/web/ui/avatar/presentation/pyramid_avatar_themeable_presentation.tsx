import { pyramidShapeDefs } from "asana/web/ui/avatar/helpers/avatar_shape_helpers";
import { AvatarThemeablePresentation, type AvatarThemeablePresentationOptions, } from "asana/web/ui/avatar/presentation/avatar_themeable_presentation";
import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesAs, TypesProps } from "asana/web/ui/base/types";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { cx } from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface PyramidAvatarThemeablePresentationOptions<T extends TypesAs = "div"> extends Omit<AvatarThemeablePresentationOptions<T>, "shapeDefs"> {
    children?: never;
}
export type PyramidAvatarThemeablePresentationProps<T extends TypesAs = "div"> = TypesProps<PyramidAvatarThemeablePresentationOptions<T>>;
export const PyramidAvatarThemeablePresentation: Types<PyramidAvatarThemeablePresentationOptions<"div">> = pureComponent(createComponent<PyramidAvatarThemeablePresentationOptions>(({ className, ...props }) => {
    return (<AvatarThemeablePresentation {...props} className={withHighlightSol(cx("PyramidAvatarThemeablePresentation", className), {
            type: "buildingBlock",
        })} shapeDefs={pyramidShapeDefs}/>);
}));
PyramidAvatarThemeablePresentation.displayName = "PyramidAvatarThemeablePresentation";
