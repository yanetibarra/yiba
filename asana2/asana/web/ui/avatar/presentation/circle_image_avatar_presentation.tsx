import { styleNameForAvatarCustomizationColor, type AvatarCustomizationColor, type BorderSentiment, } from "asana/web/ui/avatar/helpers/avatar_color_helpers";
import { CircleAvatarThemeablePresentation, type CircleAvatarThemeablePresentationOptions, type CircleAvatarThemeablePresentationProps, } from "asana/web/ui/avatar/presentation/circle_avatar_themeable_presentation";
import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesAs, TypesProps } from "asana/web/ui/base/types";
import { classNameForSentiment } from "asana/web/ui/colors/sentiment_helpers";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { cx } from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface CircleImageAvatarPresentationOptions<T extends TypesAs = "div"> extends CircleAvatarThemeablePresentationOptions<T> {
    isInteractive?: boolean;
    imgUrl: NonNullable<CircleAvatarThemeablePresentationProps["imgUrl"]>;
    borderSentiment?: BorderSentiment;
    color: AvatarCustomizationColor;
}
export type CircleImageAvatarPresentationProps<T extends TypesAs = "div"> = TypesProps<CircleImageAvatarPresentationOptions<T>>;
export const CircleImageAvatarPresentation: Types<CircleImageAvatarPresentationOptions<"div">> = pureComponent(createComponent<CircleImageAvatarPresentationOptions>(({ className, isInteractive, borderSentiment, color, ...props }) => {
    return (<CircleAvatarThemeablePresentation {...props} className={withHighlightSol(cx("CircleImageAvatarPresentation", isInteractive
            ? "CircleImageAvatarPresentation--interactive"
            : "CircleImageAvatarPresentation--default", `CircleImageAvatarPresentation--color${styleNameForAvatarCustomizationColor(color)}`, borderSentiment &&
            `CircleImageAvatarPresentation--border${classNameForSentiment(borderSentiment)}`, className), { type: "buildingBlock" })}/>);
}));
CircleImageAvatarPresentation.displayName = "CircleImageAvatarPresentation";
