import type * as ModalPropTypes from "asana/web/ui/modal/modal_core/interfaces/modal_prop_types";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { type UpsellMessageBannerWithButtonProps, UpsellMessageBannerWithButton, } from "asana/web/upsell_message_banner_with_button/upsell_message_banner_with_button";
import { capitalize } from "asana/web/util/string_helpers/index";
import React from "react";
export interface ModalMessageBannerWithButtonProps extends UpsellMessageBannerWithButtonProps {
    className?: string;
    size: ModalPropTypes.ModalSize;
}
export const ModalMessageBannerWithButton: React.FC<ModalMessageBannerWithButtonProps> = (props: ModalMessageBannerWithButtonProps) => {
    return (<UpsellMessageBannerWithButton {...props} className={withHighlightSol(cx("ModalMessageBannerWithButton", `ModalMessageBannerWithButton--size${capitalize(props.size)}`, props.className))}/>);
};
ModalMessageBannerWithButton.displayName = "ModalMessageBannerWithButton";
