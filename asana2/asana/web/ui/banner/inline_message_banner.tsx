import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { MessageBannerInlinePresentation, type MessageBannerInlinePresentationSentiment, } from "asana/web/ui/banner/presentation/message_banner_inline_presentation";
import type { MessageBannerThemeablePresentationAlign, MessageBannerThemeablePresentationSize, MessageBannerThemeablePresentationHPadding, } from "asana/web/ui/banner/presentation/message_banner_themeable_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface InlineMessageBannerProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
    services: UiServiceSet;
    message: React.ReactNode;
    button?: React.ReactElement;
    icon?: React.ReactElement;
    sentiment?: MessageBannerInlinePresentationSentiment;
    size?: MessageBannerThemeablePresentationSize;
    hPadding?: MessageBannerThemeablePresentationHPadding;
    align?: MessageBannerThemeablePresentationAlign;
}
export const InlineMessageBanner: React.ForwardRefComponent<HTMLDivElement, InlineMessageBannerProps> = React.forwardRef<HTMLDivElement, InlineMessageBannerProps>(({ services, message, button, icon, className, size = "medium", sentiment = "default", align = "space-between", hPadding, role = "banner", ...domProps }, ref) => {
    return (<MessageBannerInlinePresentation {...domProps} services={services} className={withHighlightSol(cx(className, "InlineMessageBanner"))} size={size} sentiment={sentiment} align={align} hPadding={hPadding} role={role} message={message} button={button} icon={icon} ref={ref}/>);
});
InlineMessageBanner.displayName = "InlineMessageBanner";
