import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { InlineText } from "asana/web/ui/typography/inline_text";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export enum MessageBannerStyle {
    Default,
    Upsell,
    Warning,
    Error,
    Success,
    Beta
}
export type DeprecatedMessageBannerSize = "small" | "medium";
export type DeprecatedMessageBannerAlign = "left" | "center" | "none";
export interface DeprecatedMessageBannerProps {
    children?: React.ReactNode;
    className?: string;
    contentsClassName?: string;
    size?: DeprecatedMessageBannerSize;
    style?: MessageBannerStyle;
    align?: DeprecatedMessageBannerAlign;
    role?: React.AriaRole;
}
export const DeprecatedMessageBanner: React.FC<DeprecatedMessageBannerProps> = ({ children, className, contentsClassName, size = "medium", style = MessageBannerStyle.Default, align = "left", role = "banner", }: DeprecatedMessageBannerProps) => {
    return (<InlineText className={withHighlightSol(cx("DeprecatedMessageBanner", `DeprecatedMessageBanner--${size}`, "DeprecatedMessageBanner--" + MessageBannerStyle[style]!.toLowerCase(), `DeprecatedMessageBanner--${align}`, className))} size={size} role={role}>
            <div className={cx("DeprecatedMessageBanner-contents", `DeprecatedMessageBanner-contents--${align}`, contentsClassName)}>
                {children}
            </div>
        </InlineText>);
};
DeprecatedMessageBanner.displayName = "DeprecatedMessageBanner";
