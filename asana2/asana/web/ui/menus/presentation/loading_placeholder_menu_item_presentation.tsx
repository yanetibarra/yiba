import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { MenuItemThemeablePresentation } from "asana/web/ui/menus/presentation/menu_item_themeable_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface LoadingPlaceholderMenuItemPresentationProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
    services: UiServiceSet;
    children: React.ReactNode;
}
export const LoadingPlaceholderMenuItemPresentation: React.FC<LoadingPlaceholderMenuItemPresentationProps> = ({ className, children, ...restProps }) => {
    return (<MenuItemThemeablePresentation {...restProps} as="div" className={withHighlightSol(cx("LoadingPlaceholderMenuItemPresentation", className), {
            type: "buildingBlock",
        })} isSelectable>
            {children}
        </MenuItemThemeablePresentation>);
};
LoadingPlaceholderMenuItemPresentation.displayName = "LoadingPlaceholderMenuItemPresentation";
