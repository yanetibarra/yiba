import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { MessageBannerPresentation, type MessageBannerPresentationSentiment, } from "asana/web/ui/banner/presentation/message_banner_presentation";
import type { MessageBannerThemeablePresentationAlign, MessageBannerThemeablePresentationSize, MessageBannerThemeablePresentationHPadding, } from "asana/web/ui/banner/presentation/message_banner_themeable_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface MessageBannerProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
    services: UiServiceSet;
    message: React.ReactNode;
    button?: React.ReactElement;
    icon?: React.ReactElement;
    sentiment?: MessageBannerPresentationSentiment;
    size?: MessageBannerThemeablePresentationSize;
    align?: MessageBannerThemeablePresentationAlign;
    hPadding?: MessageBannerThemeablePresentationHPadding;
}
export const MessageBanner: React.FC<MessageBannerProps> = React.forwardRef<HTMLDivElement, MessageBannerProps>(({ services, message, button, icon, className, size = "medium", sentiment = "default", align = "space-between", hPadding, role = "banner", ...domProps }, ref) => {
    return (<MessageBannerPresentation {...domProps} className={withHighlightSol(cx(className, "MessageBanner"))} size={size} sentiment={sentiment} align={align} hPadding={hPadding} role={role} message={message} button={button} icon={icon} ref={ref} services={services}/>);
});
MessageBanner.displayName = "MessageBanner";
