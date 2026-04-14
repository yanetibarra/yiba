import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { type SubtleIconButtonIcon, SubtleIconButton, } from "asana/web/ui/buttons/icon_buttons/subtle_icon_button";
import { InfoMiniIcon } from "asana/web/ui/icons/info_mini_icon";
import { Align, Side } from "asana/web/ui/layer_core/position/constants";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { ToggleTip } from "asana/web/ui/tooltip/toggle_tip/toggle_tip";
import { ToggleTipAnchor } from "asana/web/ui/tooltip/toggle_tip/toggle_tip_anchor";
import React from "react";
export { Align, Side };
export interface InfoToggleTipProps {
    className?: string;
    icon?: SubtleIconButtonIcon;
    onHide?: () => void;
    onShow?: () => void;
    services: UiServiceSet;
    side?: Side;
    tooltipText: string;
}
export const InfoToggleTip: React.FC<InfoToggleTipProps> = ({ className, icon, onHide, onShow, services, side, tooltipText, }) => {
    return (<ToggleTipAnchor layer={<ToggleTip>{tooltipText}</ToggleTip>} side={side} onShow={onShow} onHide={onHide} services={services}>
            <SubtleIconButton className={withHighlightSol(className)} aria-label={services.localization.tx("More information")} icon={icon ?? <InfoMiniIcon />} services={services} size="small"/>
        </ToggleTipAnchor>);
};
InfoToggleTip.displayName = "InfoToggleTip";
