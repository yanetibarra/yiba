import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useMenuItemBase } from "asana/web/ui/menus/base/menu_item_base";
import { defaultMenuState } from "asana/web/ui/menus/composite_context_providers/menu_state";
import { useMenuStateProvider } from "asana/web/ui/menus/composite_context_providers/menu_state_provider";
import { MenuItemPresentation, type MenuItemPresentationProps, } from "asana/web/ui/menus/presentation/menu_item_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { DsysErrorBoundaryWarningOnly } from "asana/web/ui/util/error_boundary/dsys_error_boundary_warning_only";
import { getSearchableTermFromLabel } from "asana/web/ui/util/type_to_refine/type_to_refine_utils";
import { useUniqueId } from "asana/web/ui/util/unique_id";
import React from "react";
export type MenuItemType = React.ReactElement<MenuItemProps>;
export type MenuItemIcon = React.ReactElement<{
    className?: string;
}>;
export interface MenuItemProps extends Omit<MenuItemPresentationProps, "isSelectable"> {
    className?: string;
    services: UiServiceSet;
    children?: React.ReactNode;
    parentFileName?: string;
    isDisabled?: MenuItemPresentationProps["isDisabled"];
    leftIcon?: MenuItemPresentationProps["leftIcon"];
    rightIcon?: MenuItemPresentationProps["rightIcon"];
    description?: MenuItemPresentationProps["description"];
    onItemSelect?: (event: React.UIEvent) => void;
    searchableTerm?: string;
}
export const MenuItem: React.ForwardRefComponent<HTMLDivElement, MenuItemProps> = React.forwardRef<HTMLDivElement, MenuItemProps>(({ className, onItemSelect, leftIcon, children, searchableTerm, isDisabled, id: idProp, services, parentFileName, ...otherProps }, ref) => {
    const errorBoundariesEnabled = services.experiments.enabled("dsys_error_boundaries_menus_selects");
    const defaultId = useUniqueId();
    const id = idProp ?? defaultId;
    const isErrorBoundariesPoc = services.experiments.enabled("dsys_error_boundaries_poc");
    const context = useMenuStateProvider();
    let boundaryError: Error | undefined;
    if (!context) {
        if (isErrorBoundariesPoc) {
            throw new Error(`MenuItem must be rendered within a MenuStateProvider (location: ${parentFileName ?? "not provided"})`);
        }
        else {
            const errorMessage = `MenuItem must be rendered within a MenuStateProvider (location: ${parentFileName ?? "not provided"})`;
            if (errorBoundariesEnabled) {
                boundaryError = new Error(errorMessage);
            }
            else {
                services.errorNotification.recordWarning(errorMessage, {
                    subscriberTaskIds: ["1208662729911902"],
                });
            }
        }
    }
    const state = context?.state ?? defaultMenuState();
    const menuItemProps = useMenuItemBase({
        ...otherProps,
        searchableTerm: searchableTerm ?? getSearchableTermFromLabel(children),
        onItemFound: state.setActiveId,
        isDisabled,
        state,
        id,
        onClick: onItemSelect,
        services,
        ref,
    });
    return (<MenuItemPresentation {...menuItemProps} className={withHighlightSol(cx("MenuItem", className), { type: "core" })} leftIcon={leftIcon} isDisabled={isDisabled} services={services}>
                {children}
                {errorBoundariesEnabled ? (<DsysErrorBoundaryWarningOnly error={boundaryError} services={services} errorNotificationParams={{
                subscriberTaskIds: ["1208662729911902"],
            }}/>) : null}
            </MenuItemPresentation>);
});
MenuItem.displayName = "MenuItem";
