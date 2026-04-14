import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface FacepileStructureProps {
    className?: string;
    children?: React.ReactNode;
    services: UiServiceSet;
}
function _renderItem(item: React.ReactNode, isNewAvatarsEnabled: boolean) {
    return (<li className={cx("FacepileStructure-item", {
            "FacepileStructure-item--newAvatarsEnabled": isNewAvatarsEnabled,
        })}>
            {item}
        </li>);
}
export const FacepileStructure: React.FC<FacepileStructureProps> = pureComponent(({ children, className, services }) => {
    const isNewAvatarsEnabled = services.experiments.enabled("dsys_new_avatars");
    const items = React.Children.toArray(children);
    items.reverse();
    return (<ul className={withHighlightSol(cx("FacepileStructure", className), {
            type: "buildingBlock",
        })} aria-hidden>
                {...items.map(item => _renderItem(item, isNewAvatarsEnabled))}
            </ul>);
});
FacepileStructure.displayName = "FacepileStructure";
