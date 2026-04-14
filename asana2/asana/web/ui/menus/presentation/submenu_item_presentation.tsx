import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesProps } from "asana/web/ui/base/types";
import { ChevronRightIcon } from "asana/web/ui/icons/chevron_right_icon";
import { MenuItemThemeablePresentation, type MenuItemThemeablePresentationOptions, } from "asana/web/ui/menus/presentation/menu_item_themeable_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export type SubmenuItemPresentationElementName = "div";
export type SubmenuItemPresentationOptions<T extends SubmenuItemPresentationElementName = "div"> = Omit<MenuItemThemeablePresentationOptions<T>, "rightIcon" | "isSelectable"> & {};
export type SubmenuItemPresentationProps<T extends SubmenuItemPresentationElementName = "div"> = TypesProps<SubmenuItemPresentationOptions<T>>;
export const SubmenuItemPresentation: Types<Omit<MenuItemThemeablePresentationOptions<"div">, "rightIcon" | "isSelectable">> = createComponent<SubmenuItemPresentationOptions>(({ className, children, services, ...restProps }) => {
    return (<MenuItemThemeablePresentation {...restProps} as="div" className={withHighlightSol(cx("SubmenuItemPresentation", className), {
            type: "buildingBlock",
        })} rightIcon={<ChevronRightIcon />} services={services}>
                {children}
            </MenuItemThemeablePresentation>);
});
SubmenuItemPresentation.displayName = "SubmenuItemPresentation";
