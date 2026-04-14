import { squircleShapeDefs } from "asana/web/ui/avatar/helpers/avatar_shape_helpers";
import { AvatarThemeablePresentation, type AvatarThemeablePresentationOptions, } from "asana/web/ui/avatar/presentation/avatar_themeable_presentation";
import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesAs, TypesProps } from "asana/web/ui/base/types";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { cx } from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface SquircleAvatarThemeablePresentationOptions<T extends TypesAs = "div"> extends Omit<AvatarThemeablePresentationOptions<T>, "shapeDefs"> {
}
export type SquircleAvatarThemeablePresentationProps<T extends TypesAs = "div"> = TypesProps<SquircleAvatarThemeablePresentationOptions<T>>;
export const SquircleAvatarThemeablePresentation: Types<SquircleAvatarThemeablePresentationOptions<"div">> = pureComponent(createComponent<SquircleAvatarThemeablePresentationOptions>(({ className, ...props }) => {
    return (<AvatarThemeablePresentation {...props} className={withHighlightSol(cx("SquircleAvatarThemeablePresentation", className), {
            type: "buildingBlock",
        })} shapeDefs={squircleShapeDefs}/>);
}));
SquircleAvatarThemeablePresentation.displayName = "SquircleAvatarThemeablePresentation";
