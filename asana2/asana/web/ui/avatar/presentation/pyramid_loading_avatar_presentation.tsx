import type { AvatarSize } from "asana/web/ui/avatar/helpers/avatar_shape_helpers";
import { pyramidShapeDefs } from "asana/web/ui/avatar/helpers/avatar_shape_helpers";
import { LoadingAvatarThemeablePresentation } from "asana/web/ui/avatar/presentation/loading_avatar_themeable_presentation";
import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesAs, TypesOptions, TypesProps } from "asana/web/ui/base/types";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { cx } from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface PyramidLoadingAvatarPresentationOptions<T extends TypesAs = "div"> extends TypesOptions<T> {
    size: AvatarSize;
}
export type PyramidLoadingAvatarPresentationProps<T extends TypesAs = "div"> = TypesProps<PyramidLoadingAvatarPresentationOptions<T>>;
export const PyramidLoadingAvatarPresentation: Types<PyramidLoadingAvatarPresentationOptions<"div">> = pureComponent(createComponent<PyramidLoadingAvatarPresentationOptions>(({ className, size, ...props }) => {
    return (<LoadingAvatarThemeablePresentation {...props} size={size} shapeDefs={pyramidShapeDefs} className={withHighlightSol(cx("PyramidLoadingAvatarPresentation", className), {
            type: "buildingBlock",
        })}/>);
}));
PyramidLoadingAvatarPresentation.displayName = "PyramidLoadingAvatarPresentation";
