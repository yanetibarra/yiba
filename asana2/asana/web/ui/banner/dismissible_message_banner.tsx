import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { MessageBanner, type MessageBannerProps } from "asana/web/ui/banner/message_banner";
import { SubtleIconButton } from "asana/web/ui/buttons/icon_buttons/subtle_icon_button";
import { XIcon } from "asana/web/ui/icons/icons";
import { HStack } from "asana/web/ui/stack/h_stack";
import type React from "react";
export interface DismissibleMessageBannerProps extends MessageBannerProps {
    onDismiss: () => void;
    button?: React.ReactElement;
    services: UiServiceSet;
}
export const DismissibleMessageBanner: React.FC<DismissibleMessageBannerProps> = ({ onDismiss, button, services, ...rest }) => {
    const dismissButton = (<SubtleIconButton aria-label={services.localization.tx("Dismiss banner")} icon={<XIcon />} services={services} onClick={onDismiss}/>);
    const buttons = (<HStack align="center" justify="space-between" gap="spacing-8">
            {button}
            {dismissButton}
        </HStack>);
    return <MessageBanner {...rest} button={buttons} services={services}/>;
};
DismissibleMessageBanner.displayName = "DismissibleMessageBanner";
