import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesProps } from "asana/web/ui/base/types";
import { MenuItemThemeablePresentation, type MenuItemThemeablePresentationOptions, } from "asana/web/ui/menus/presentation/menu_item_themeable_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export type MenuItemDangerPresentationElementName = "div";
export type MenuItemDangerPresentationOptions<T extends MenuItemDangerPresentationElementName = "div"> = Omit<MenuItemThemeablePresentationOptions<T>, "isSelectable"> & {};
export type MenuItemDangerPresentationProps<T extends MenuItemDangerPresentationElementName = "div"> = TypesProps<MenuItemDangerPresentationOptions<T>>;
export const MenuItemDangerPresentation: Types<Omit<MenuItemDangerPresentationOptions<"div">, "isSelectable">> = createComponent<MenuItemDangerPresentationOptions>(({ className, children, ...restProps }) => {
    return (<MenuItemThemeablePresentation {...restProps} as="div" className={withHighlightSol(cx("MenuItemDangerPresentation", className), {
            type: "buildingBlock",
        })}>
            {children}
        </MenuItemThemeablePresentation>);
});
MenuItemDangerPresentation.displayName = "MenuItemDangerPresentation";
