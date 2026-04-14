import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export type DeprecatedThemeableItemBackgroundStructureItemIcon = React.ReactElement<{
    className?: string;
}>;
export interface DeprecatedThemeableItemBackgroundStructureProps {
    className?: string;
    isHighlighted?: boolean;
    children?: React.ReactNode;
    services: UiServiceSet;
}
export const DeprecatedThemeableItemBackgroundStructure: React.FC<DeprecatedThemeableItemBackgroundStructureProps> = ({ className, children, isHighlighted }) => {
    return (<div className={withHighlightSol(cx({
            "DeprecatedThemeableItemBackgroundStructure--isHighlighted": !!isHighlighted,
        }, "DeprecatedThemeableItemBackgroundStructure", className), { type: "buildingBlock" })}>
            {children}
        </div>);
};
DeprecatedThemeableItemBackgroundStructure.displayName =
    "DeprecatedThemeableItemBackgroundStructure";
