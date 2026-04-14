import { circleShapeDefs } from "asana/web/ui/avatar/helpers/avatar_shape_helpers";
import { AvatarThemeablePresentation, type AvatarThemeablePresentationOptions, } from "asana/web/ui/avatar/presentation/avatar_themeable_presentation";
import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesAs, TypesProps } from "asana/web/ui/base/types";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { cx } from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface CircleAvatarThemeablePresentationOptions<T extends TypesAs = "div"> extends Omit<AvatarThemeablePresentationOptions<T>, "shapeDefs"> {
}
export type CircleAvatarThemeablePresentationProps<T extends TypesAs = "div"> = TypesProps<CircleAvatarThemeablePresentationOptions<T>>;
export const CircleAvatarThemeablePresentation: Types<CircleAvatarThemeablePresentationOptions<"div">> = pureComponent(createComponent<CircleAvatarThemeablePresentationOptions>(({ className, ...props }) => {
    return (<AvatarThemeablePresentation {...props} className={withHighlightSol(cx("CircleAvatarThemeablePresentation", className), {
            type: "buildingBlock",
        })} shapeDefs={circleShapeDefs}/>);
}));
CircleAvatarThemeablePresentation.displayName = "CircleAvatarThemeablePresentation";
