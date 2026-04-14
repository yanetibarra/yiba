import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesProps } from "asana/web/ui/base/types";
import { MenuItemThemeablePresentation, type MenuItemThemeablePresentationElementName, type MenuItemThemeablePresentationOptions, } from "asana/web/ui/menus/presentation/menu_item_themeable_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import type React from "react";
export type MenuItemPresentationOptions<T extends MenuItemThemeablePresentationElementName = "div"> = MenuItemThemeablePresentationOptions<T> & {};
export type MenuItemPresentationProps<T extends MenuItemThemeablePresentationElementName = "div"> = TypesProps<MenuItemPresentationOptions<T>>;
export const MenuItemPresentation: Types<MenuItemPresentationOptions<"div">> = createComponent<MenuItemPresentationOptions>(({ as = "div", className, children, ...restProps }) => {
    return (<MenuItemThemeablePresentation {...restProps} as={as} className={withHighlightSol(cx("MenuItemPresentation", className), {
            type: "buildingBlock",
        })}>
                    {children}
                </MenuItemThemeablePresentation>);
});
MenuItemPresentation.displayName = "MenuItemPresentation";
