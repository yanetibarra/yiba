import { type AvatarCustomizationColor, styleNameForAvatarCustomizationColor, } from "asana/web/ui/avatar/helpers/avatar_color_helpers";
import { truncateTextForAvatar } from "asana/web/ui/avatar/helpers/avatar_text_helpers";
import { SquircleAvatarThemeablePresentation, type SquircleAvatarThemeablePresentationOptions, } from "asana/web/ui/avatar/presentation/squircle_avatar_themeable_presentation";
import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesAs, TypesProps } from "asana/web/ui/base/types";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { cx } from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface SquircleTextAvatarPresentationOptions<T extends TypesAs = "div"> extends Omit<SquircleAvatarThemeablePresentationOptions<T>, "imgUrl"> {
    color: AvatarCustomizationColor;
    variant?: "primary" | "secondary";
    text: string;
    isInteractive?: boolean;
}
export type SquircleTextAvatarPresentationProps<T extends TypesAs = "div"> = TypesProps<SquircleTextAvatarPresentationOptions<T>>;
export const SquircleTextAvatarPresentation: Types<SquircleTextAvatarPresentationOptions<"div">> = pureComponent(createComponent<SquircleTextAvatarPresentationOptions>(({ className, text, color, variant = "secondary", size = "sizing-36", isInteractive = false, ...props }) => {
    const numberOfCharacters = ["sizing-16", "sizing-20"].includes(size) ? 1 : 2;
    const processedText = truncateTextForAvatar(text, numberOfCharacters);
    return (<SquircleAvatarThemeablePresentation {...props} size={size} className={withHighlightSol(cx("SquircleTextAvatarPresentation", `SquircleTextAvatarPresentation--${variant}`, isInteractive
            ? "SquircleTextAvatarPresentation--interactive"
            : undefined, `SquircleTextAvatarPresentation--color${styleNameForAvatarCustomizationColor(color)}`, className), { type: "buildingBlock" })}>
                        {processedText}
                    </SquircleAvatarThemeablePresentation>);
}));
SquircleTextAvatarPresentation.displayName = "SquircleTextAvatarPresentation";
