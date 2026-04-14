import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesProps } from "asana/web/ui/base/types";
import { CheckMiniIcon } from "asana/web/ui/icons/check_mini_icon";
import { MenuItemThemeablePresentation, type MenuItemThemeablePresentationOptions, } from "asana/web/ui/menus/presentation/menu_item_themeable_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export type RadioMenuItemPresentationElementName = "div";
export type RadioMenuItemPresentationOptions<T extends RadioMenuItemPresentationElementName = "div"> = Omit<MenuItemThemeablePresentationOptions<T>, "leftIcon" | "isSelectable"> & {
    isSelected: boolean;
};
export type RadioMenuItemPresentationProps<T extends RadioMenuItemPresentationElementName = "div"> = TypesProps<RadioMenuItemPresentationOptions<T>>;
export const RadioMenuItemPresentation: Types<RadioMenuItemPresentationOptions<"div">> = createComponent<RadioMenuItemPresentationOptions>(({ className, isSelected, children, services, ...restProps }) => {
    return (<MenuItemThemeablePresentation {...restProps} as="div" className={withHighlightSol(cx("RadioMenuItemPresentation", className), {
            type: "buildingBlock",
        })} leftIcon={isSelected ? <CheckMiniIcon /> : null} services={services} isSelectable>
                    {children}
                </MenuItemThemeablePresentation>);
});
RadioMenuItemPresentation.displayName = "RadioMenuItemPresentation";
