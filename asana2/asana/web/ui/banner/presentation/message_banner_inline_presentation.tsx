import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { MessageBannerThemeablePresentation, type MessageBannerThemeablePresentationAlign, type MessageBannerThemeablePresentationHPadding, type MessageBannerThemeablePresentationSize, } from "asana/web/ui/banner/presentation/message_banner_themeable_presentation";
import { classNameForSentiment } from "asana/web/ui/colors/sentiment_helpers";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export type MessageBannerInlinePresentationSentiment = "default" | "upsell" | "warning" | "danger" | "success" | "beta";
export interface MessageBannerInlinePresentationProps extends React.HTMLAttributes<HTMLDivElement> {
    services: UiServiceSet;
    className?: string;
    message: React.ReactNode;
    button?: React.ReactElement;
    icon?: React.ReactElement;
    sentiment?: MessageBannerInlinePresentationSentiment;
    size?: MessageBannerThemeablePresentationSize;
    align?: MessageBannerThemeablePresentationAlign;
    hPadding?: MessageBannerThemeablePresentationHPadding;
}
export const MessageBannerInlinePresentation: React.ForwardRefComponent<HTMLDivElement, MessageBannerInlinePresentationProps> = React.forwardRef<HTMLDivElement, MessageBannerInlinePresentationProps>(({ services, message, button, icon, className, size = "medium", sentiment = "default", align = "start", hPadding, ...domProps }, ref) => {
    const sentimentStyle = classNameForSentiment(sentiment);
    return (<MessageBannerThemeablePresentation {...domProps} services={services} className={withHighlightSol(cx(className, "MessageBannerInlinePresentation", `MessageBannerInlinePresentation--sentiment${sentimentStyle}`), { type: "buildingBlock" })} size={size} align={align} message={message} button={button} icon={icon} hPadding={hPadding}/>);
});
MessageBannerInlinePresentation.displayName = "MessageBannerInlinePresentation";
