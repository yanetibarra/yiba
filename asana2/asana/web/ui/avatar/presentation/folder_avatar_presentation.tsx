import { styleNameForAvatarCustomizationColor, type AvatarCustomizationColor, } from "asana/web/ui/avatar/helpers/avatar_color_helpers";
import { FolderAvatarThemeablePresentation, type FolderAvatarThemeablePresentationOptions, } from "asana/web/ui/avatar/presentation/folder_avatar_themeable_presentation";
import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesAs, TypesProps } from "asana/web/ui/base/types";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { cx } from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface FolderAvatarPresentationOptions<T extends TypesAs = "div"> extends Omit<FolderAvatarThemeablePresentationOptions<T>, "imgUrl"> {
    isInteractive?: boolean;
    color: AvatarCustomizationColor;
}
export type FolderAvatarPresentationProps<T extends TypesAs = "div"> = TypesProps<FolderAvatarPresentationOptions<T>>;
export const FolderAvatarPresentation: Types<FolderAvatarPresentationOptions<"div">> = pureComponent(createComponent<FolderAvatarPresentationOptions>(({ className, isInteractive, color, ...props }) => {
    return (<FolderAvatarThemeablePresentation {...props} className={withHighlightSol(cx("FolderAvatarPresentation", isInteractive
            ? "FolderAvatarPresentation--interactive"
            : "FolderAvatarPresentation--default", `FolderAvatarPresentation--color${styleNameForAvatarCustomizationColor(color)}`, className), { type: "buildingBlock" })}/>);
}));
FolderAvatarPresentation.displayName = "FolderAvatarPresentation";
