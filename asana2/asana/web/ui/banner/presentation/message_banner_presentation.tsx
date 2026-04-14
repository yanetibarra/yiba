import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { MessageBannerThemeablePresentation, type MessageBannerThemeablePresentationAlign, type MessageBannerThemeablePresentationHPadding, type MessageBannerThemeablePresentationSize, } from "asana/web/ui/banner/presentation/message_banner_themeable_presentation";
import { classNameForSentiment } from "asana/web/ui/colors/sentiment_helpers";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export type MessageBannerPresentationSentiment = "default" | "upsell" | "warning" | "danger" | "success" | "beta";
export interface MessageBannerPresentationProps extends React.HTMLAttributes<HTMLDivElement> {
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
export const MessageBannerPresentation: React.ForwardRefComponent<HTMLDivElement, MessageBannerPresentationProps> = React.forwardRef<HTMLDivElement, MessageBannerPresentationProps>(({ services, message, button, icon, className, size = "medium", sentiment = "default", align = "start", hPadding, ...domProps }: MessageBannerPresentationProps, ref) => {
    const sentimentStyle = classNameForSentiment(sentiment);
    return (<MessageBannerThemeablePresentation {...domProps} services={services} className={withHighlightSol(cx(className, "MessageBannerPresentation", `MessageBannerPresentation--sentiment${sentimentStyle}`), { type: "buildingBlock" })} size={size} align={align} hPadding={hPadding} message={message} button={button} icon={icon} ref={ref}/>);
});
MessageBannerPresentation.displayName = "MessageBannerPresentation";
