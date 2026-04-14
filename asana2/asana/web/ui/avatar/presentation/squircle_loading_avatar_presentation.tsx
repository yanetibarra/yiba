import type { AvatarSize } from "asana/web/ui/avatar/helpers/avatar_shape_helpers";
import { squircleShapeDefs } from "asana/web/ui/avatar/helpers/avatar_shape_helpers";
import { LoadingAvatarThemeablePresentation } from "asana/web/ui/avatar/presentation/loading_avatar_themeable_presentation";
import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesAs, TypesOptions, TypesProps } from "asana/web/ui/base/types";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { cx } from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface SquircleLoadingAvatarPresentationOptions<T extends TypesAs = "div"> extends TypesOptions<T> {
    size: AvatarSize;
}
export type SquircleLoadingAvatarPresentationProps<T extends TypesAs = "div"> = TypesProps<SquircleLoadingAvatarPresentationOptions<T>>;
export const SquircleLoadingAvatarPresentation: Types<SquircleLoadingAvatarPresentationOptions<"div">> = pureComponent(createComponent<SquircleLoadingAvatarPresentationOptions>(({ className, size, ...props }) => {
    return (<LoadingAvatarThemeablePresentation {...props} size={size} shapeDefs={squircleShapeDefs} className={withHighlightSol(cx("SquircleLoadingAvatarPresentation", className), {
            type: "buildingBlock",
        })}/>);
}));
SquircleLoadingAvatarPresentation.displayName = "SquircleLoadingAvatarPresentation";
