import { MessageBannerStyle, type DeprecatedMessageBannerProps, DeprecatedMessageBanner, } from "asana/web/ui/banner/deprecated_message_banner";
import type * as ModalPropTypes from "asana/web/ui/modal/modal_core/interfaces/modal_prop_types";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { capitalize } from "asana/web/util/string_helpers/index";
import React from "react";
export const Style: typeof MessageBannerStyle = MessageBannerStyle;
export interface ModalMessageBannerProps extends Omit<DeprecatedMessageBannerProps, "size"> {
    size: ModalPropTypes.ModalSize;
    isInHeaderlessModal?: boolean;
}
export const ModalMessageBanner: React.FC<ModalMessageBannerProps> = (props: ModalMessageBannerProps) => {
    return (<DeprecatedMessageBanner {...props} className={withHighlightSol(cx({
            "ModalMessageBanner--inHeaderlessModal": !!props.isInHeaderlessModal,
        }, "ModalMessageBanner", `ModalMessageBanner--size${capitalize(props.size)}`, props.className))} size={undefined}/>);
};
ModalMessageBanner.displayName = "ModalMessageBanner";
