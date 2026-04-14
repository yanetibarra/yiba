import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { InlineMessageBanner } from "asana/web/ui/banner/inline_message_banner";
import type { MessageBannerInlinePresentationSentiment } from "asana/web/ui/banner/presentation/message_banner_inline_presentation";
import type { MessageBannerThemeablePresentationAlign, MessageBannerThemeablePresentationSize, MessageBannerThemeablePresentationHPadding, } from "asana/web/ui/banner/presentation/message_banner_themeable_presentation";
import { SubtleIconButton } from "asana/web/ui/buttons/icon_buttons/subtle_icon_button";
import { XIcon } from "asana/web/ui/icons/icons";
import { HStack } from "asana/web/ui/stack/h_stack";
import React from "react";
export interface DismissibleInlineMessageBannerProps extends React.HTMLAttributes<HTMLDivElement> {
    services: UiServiceSet;
    className?: string;
    message: React.ReactNode;
    button?: React.ReactElement;
    icon?: React.ReactElement;
    sentiment?: MessageBannerInlinePresentationSentiment;
    size?: MessageBannerThemeablePresentationSize;
    align?: MessageBannerThemeablePresentationAlign;
    hPadding?: MessageBannerThemeablePresentationHPadding;
    onDismiss: () => void;
}
export const DismissibleInlineMessageBanner: React.ForwardRefComponent<HTMLDivElement, DismissibleInlineMessageBannerProps> = React.forwardRef<HTMLDivElement, DismissibleInlineMessageBannerProps>(({ services, message, button, icon, className, size = "medium", sentiment = "default", align = "start", hPadding, role = "banner", onDismiss, ...domProps }, ref) => {
    const dismissButton = (<SubtleIconButton aria-label={services.localization.tx("Dismiss banner")} icon={<XIcon />} services={services} onClick={onDismiss}/>);
    const buttons = (<HStack align="center" justify="space-between" gap="spacing-8">
                {button}
                {dismissButton}
            </HStack>);
    return (<InlineMessageBanner {...domProps} align={align} sentiment={sentiment} icon={icon} button={buttons} size={size} message={message} className={className} role={role} ref={ref} services={services} hPadding={hPadding}/>);
});
DismissibleInlineMessageBanner.displayName = "DismissibleInlineMessageBanner";
