import { MENU_ITEM_ICON_GAP } from "asana/web/ui/menus/presentation/menu_item_themeable_presentation";
import { HStack } from "asana/web/ui/stack/h_stack";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface MenuHeaderStructureProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
    children: React.ReactNode;
}
export const MenuHeaderStructure: React.FC<MenuHeaderStructureProps> = ({ className, children, ...domProps }) => {
    return (<HStack className={withHighlightSol(cx("MenuHeaderStructure", className), {
            type: "buildingBlock",
        })} align="center" gap={MENU_ITEM_ICON_GAP} {...domProps}>
            {children}
        </HStack>);
};
MenuHeaderStructure.displayName = "MenuHeaderStructure";
