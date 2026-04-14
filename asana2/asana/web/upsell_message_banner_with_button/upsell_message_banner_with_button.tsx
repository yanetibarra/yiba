import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { MessageBannerStyle, DeprecatedMessageBanner, } from "asana/web/ui/banner/deprecated_message_banner";
import { DeprecatedMessageBannerStructure } from "asana/web/ui/banner/deprecated_message_banner_structure";
import { PrimaryUpsellButton } from "asana/web/ui/buttons/primary_upsell_button";
import type { IconProps } from "asana/web/ui/icons/icon";
import cx from "asana/web/ui/util/class_names";
import { useEffectOnce } from "asana/web/ui/util/use_effect_once";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface UpsellMessageBannerWithButtonProps {
    className?: string;
    message: string | React.ReactNode;
    icon?: React.ReactElement<IconProps>;
    buttonText: string;
    onFirstRender?: () => void;
    onClick: () => void;
    services: UiServiceSet;
}
export const UpsellMessageBannerWithButton: React.FC<UpsellMessageBannerWithButtonProps> = pureComponent(({ className, message, icon, onFirstRender, onClick, services, buttonText }) => {
    useEffectOnce(() => {
        if (onFirstRender) {
            onFirstRender();
        }
    });
    return (<DeprecatedMessageBanner className={cx("UpsellMessageBannerWithButton", className)} style={MessageBannerStyle.Upsell}>
                <DeprecatedMessageBannerStructure className="UpsellMessageBannerWithButton-deprecatedMessageBannerStructure" size="medium" icon={icon} message={message} button={<PrimaryUpsellButton children={buttonText} onClick={onClick} services={services}/>}/>
            </DeprecatedMessageBanner>);
});
UpsellMessageBannerWithButton.displayName = "UpsellMessageBannerWithButton";
