import type { PlaceholderAvatarSize, PlaceholderIconDefs, } from "asana/web/ui/avatar/helpers/avatar_icon_helpers";
import { CircleAvatarThemeablePresentation, type CircleAvatarThemeablePresentationOptions, } from "asana/web/ui/avatar/presentation/circle_avatar_themeable_presentation";
import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesAs, TypesProps } from "asana/web/ui/base/types";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { cx } from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface CircleAvatarPlaceholderPresentationOptions<T extends TypesAs = "div"> extends Omit<CircleAvatarThemeablePresentationOptions<T>, "imgUrl" | "isMuted"> {
    size: PlaceholderAvatarSize;
    iconDefs: PlaceholderIconDefs;
    isInteractive?: boolean;
}
export type CircleAvatarPlaceholderPresentationProps<T extends TypesAs = "div"> = TypesProps<CircleAvatarPlaceholderPresentationOptions<T>>;
export const CircleAvatarPlaceholderPresentation: Types<CircleAvatarPlaceholderPresentationOptions<"div">> = pureComponent(createComponent<CircleAvatarPlaceholderPresentationOptions>(({ className, iconDefs, isInteractive = false, size, ...props }) => (<CircleAvatarThemeablePresentation {...props} size={size} className={withHighlightSol(cx("CircleAvatarPlaceholderPresentation", isInteractive && "CircleAvatarPlaceholderPresentation--interactive", className), { type: "buildingBlock" })}>
                {iconDefs[size]}
            </CircleAvatarThemeablePresentation>)));
CircleAvatarPlaceholderPresentation.displayName = "CircleAvatarPlaceholderPresentation";
