import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type { IconProps } from "asana/web/ui/icons/icon";
import { useColorAsset } from "asana/web/ui/scss/tokens/helpers/color_asset_injector";
import { cx } from "asana/web/ui/util/class_names";
import React from "react";
interface Props extends IconProps {
    className?: string;
    services: UiServiceSet;
}
export const AddCustomRuleGalleryIcon: React.FC<Props> = ({ className, services }) => {
    const addCustomRuleGalleryIcon = useColorAsset({
        asset: {
            defaultValue: (<img alt="" src="https://d3ki9tyy5l5ruj.cloudfront.net/obj/304b08ee7966ee11a24f961bba061397bfde7dfa/add-custom-rule-gallery-icon.svg" className={cx("AddCustomRuleGalleryIcon", className)}/>),
            darkValue: (<img alt="" src="https://d3ki9tyy5l5ruj.cloudfront.net/obj/97b70ad67ab5b837dd7c19fe909a97cd9589ec26/add-custom-rule-gallery-icon-dark.svg" className={cx("AddCustomRuleGalleryIcon", className)}/>),
        },
        services,
    });
    return addCustomRuleGalleryIcon;
};
AddCustomRuleGalleryIcon.displayName = "AddCustomRuleGalleryIcon";
