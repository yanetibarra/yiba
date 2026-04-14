import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { ChipWithIcon, type ChipWithIconProps, } from "asana/web/ui/page_headers/chip_with_icon/chip_with_icon";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { cx } from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export type StaticChipIconSize = "20" | "28" | "36";
export interface StaticChipIconProps extends React.PropsWithChildren {
    className?: string;
    size: StaticChipIconSize;
    services: UiServiceSet;
    color: ChipWithIconProps["color"];
}
export const StaticChipIcon: React.FC<StaticChipIconProps> = pureComponent(({ className, children, size, services, color }) => {
    return (<div className={withHighlightSol(cx(className, "StaticChipIcon", `StaticChipIcon--size${size}`, `StaticChipIcon--${color}`), { type: "core" })}>
                <ChipWithIcon className="StaticChipIcon-chip" color={color} icon={children}/>
            </div>);
});
StaticChipIcon.displayName = "StaticChipIcon";
