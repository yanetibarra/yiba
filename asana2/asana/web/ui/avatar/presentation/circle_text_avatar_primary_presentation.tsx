import { type BorderSentiment, type AvatarCustomizationColor, styleNameForAvatarCustomizationColor, } from "asana/web/ui/avatar/helpers/avatar_color_helpers";
import { truncateTextForAvatar } from "asana/web/ui/avatar/helpers/avatar_text_helpers";
import { CircleAvatarThemeablePresentation, type CircleAvatarThemeablePresentationOptions, } from "asana/web/ui/avatar/presentation/circle_avatar_themeable_presentation";
import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesAs, TypesProps } from "asana/web/ui/base/types";
import { classNameForSentiment } from "asana/web/ui/colors/sentiment_helpers";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { cx } from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface CircleTextAvatarPrimaryPresentationOptions<T extends TypesAs = "div"> extends Omit<CircleAvatarThemeablePresentationOptions<T>, "imgUrl"> {
    color: AvatarCustomizationColor;
    text: string;
    isInteractive?: boolean;
    borderSentiment?: BorderSentiment;
}
export type CircleTextAvatarPrimaryPresentationProps<T extends TypesAs = "div"> = TypesProps<CircleTextAvatarPrimaryPresentationOptions<T>>;
export const CircleTextAvatarPrimaryPresentation: Types<CircleTextAvatarPrimaryPresentationOptions<"div">> = pureComponent(createComponent<CircleTextAvatarPrimaryPresentationOptions>(({ className, text, color, size = "sizing-36", isInteractive = false, borderSentiment, ...props }) => {
    const numberOfCharacters = size === "sizing-16" ? 1 : 2;
    const processedText = truncateTextForAvatar(text, numberOfCharacters);
    return (<CircleAvatarThemeablePresentation {...props} size={size} className={withHighlightSol(cx("CircleTextAvatarPrimaryPresentation", isInteractive && "CircleTextAvatarPrimaryPresentation--interactive", `CircleTextAvatarPrimaryPresentation--color${styleNameForAvatarCustomizationColor(color)}`, borderSentiment &&
            `CircleTextAvatarPrimaryPresentation--border${classNameForSentiment(borderSentiment)}`, className), { type: "buildingBlock" })}>
                    {processedText}
                </CircleAvatarThemeablePresentation>);
}));
CircleTextAvatarPrimaryPresentation.displayName = "CircleTextAvatarPrimaryPresentation";
