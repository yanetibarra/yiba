import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { HStack } from "asana/web/ui/stack/h_stack";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { BlockText } from "asana/web/ui/typography/block_text";
import cx from "asana/web/ui/util/class_names";
import { capitalize } from "asana/web/util/string_helpers/index";
import React from "react";
export type MessageBannerThemeablePresentationSize = "small" | "medium";
export type MessageBannerThemeablePresentationAlign = "start" | "center" | "space-between";
export type MessageBannerThemeablePresentationHPadding = "spacing-0" | "spacing-4" | "spacing-8" | "spacing-12" | "spacing-16" | "spacing-24" | "spacing-32" | "spacing-48" | "spacing-64" | "spacing-80";
export interface MessageBannerThemeablePresentationProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
    services: UiServiceSet;
    message: React.ReactNode;
    button?: React.ReactElement;
    icon?: React.ReactElement;
    size?: MessageBannerThemeablePresentationSize;
    align?: MessageBannerThemeablePresentationAlign;
    hPadding?: MessageBannerThemeablePresentationHPadding;
}
export const MessageBannerThemeablePresentation: React.ForwardRefComponent<HTMLDivElement, MessageBannerThemeablePresentationProps> = React.forwardRef<HTMLDivElement, MessageBannerThemeablePresentationProps>(({ services, message, button, icon, className, size = "medium", align = "space-between", hPadding, ...domProps }, ref) => {
    return (<HStack {...domProps} className={withHighlightSol(cx(className, "MessageBannerThemeablePresentation", `MessageBannerThemeablePresentation--size${capitalize(size)}`, hPadding && `MessageBannerThemeablePresentation--hPadding-${hPadding}`), { type: "buildingBlock" })} align="center" justify={align} gap="spacing-8" ref={ref}>
                <HStack align="start" gap="spacing-8" className="MessageBannerThemeablePresentation-content">
                    {icon && (<HStack align="center" className="MessageBannerThemeablePresentation-icon">
                            {icon}
                        </HStack>)}

                    <BlockText size={size} className="MessageBannerThemeablePresentation-message">
                        {message}
                    </BlockText>
                </HStack>
                {button && (<div className="MessageBannerThemeablePresentation-button">{button}</div>)}
            </HStack>);
});
MessageBannerThemeablePresentation.displayName = "MessageBannerThemeablePresentation";
