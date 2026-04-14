import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesProps } from "asana/web/ui/base/types";
import { VisualOnlyCheckbox } from "asana/web/ui/forms/checkable_inputs/visual_only_checkbox";
import { MenuItemThemeablePresentation, type MenuItemThemeablePresentationOptions, } from "asana/web/ui/menus/presentation/menu_item_themeable_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export type CheckboxMenuItemPresentationElementName = "div";
export type CheckboxMenuItemPresentationOptions<T extends CheckboxMenuItemPresentationElementName = "div"> = Omit<MenuItemThemeablePresentationOptions<T>, "leftIcon" | "isSelectable"> & {
    isSelected: boolean;
};
export type CheckboxMenuItemPresentationProps<T extends CheckboxMenuItemPresentationElementName = "div"> = TypesProps<CheckboxMenuItemPresentationOptions<T>>;
export const CheckboxMenuItemPresentation: Types<CheckboxMenuItemPresentationOptions<"div">> = createComponent<CheckboxMenuItemPresentationOptions>(({ className, isSelected, isDisabled, children, services, ...restProps }) => {
    return (<MenuItemThemeablePresentation {...restProps} as="div" className={withHighlightSol(cx("CheckboxMenuItemPresentation", className), {
            type: "buildingBlock",
        })} leftIcon={<VisualOnlyCheckbox checked={isSelected} disabled={isDisabled} services={services}/>} isDisabled={isDisabled} isSelectable services={services}>
                    {children}
                </MenuItemThemeablePresentation>);
});
CheckboxMenuItemPresentation.displayName = "CheckboxMenuItemPresentation";
