import { folderShapeDefs } from "asana/web/ui/avatar/helpers/avatar_shape_helpers";
import { AvatarThemeablePresentation, type AvatarThemeablePresentationOptions, } from "asana/web/ui/avatar/presentation/avatar_themeable_presentation";
import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesAs, TypesProps } from "asana/web/ui/base/types";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { cx } from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface FolderAvatarThemeablePresentationOptions<T extends TypesAs = "div"> extends Omit<AvatarThemeablePresentationOptions<T>, "shapeDefs"> {
    children?: never;
}
export type FolderAvatarThemeablePresentationProps<T extends TypesAs = "div"> = TypesProps<FolderAvatarThemeablePresentationOptions<T>>;
export const FolderAvatarThemeablePresentation: Types<FolderAvatarThemeablePresentationOptions<"div">> = pureComponent(createComponent<FolderAvatarThemeablePresentationOptions>(({ className, ...props }) => {
    return (<AvatarThemeablePresentation {...props} className={withHighlightSol(cx("FolderAvatarThemeablePresentation", className), {
            type: "buildingBlock",
        })} shapeDefs={folderShapeDefs}/>);
}));
FolderAvatarThemeablePresentation.displayName = "FolderAvatarThemeablePresentation";
