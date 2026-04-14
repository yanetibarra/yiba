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
interface MenuItemWithWarningTrackerProps extends Omit<MenuItemPresentationProps, "isSelectable"> {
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
export const MenuItemWithWarningTracker: React.ForwardRefComponent<HTMLDivElement, MenuItemWithWarningTrackerProps> = React.forwardRef<HTMLDivElement, MenuItemWithWarningTrackerProps>(({ className, onItemSelect, leftIcon, children, searchableTerm, isDisabled, id: idProp, services, parentFileName, ...otherProps }, ref) => {
    const defaultId = useUniqueId();
    const id = idProp ?? defaultId;
    const isErrorBoundariesPoc = services.experiments.enabled("dsys_error_boundaries_poc");
    const context = useMenuStateProvider();
    let contextError: Error | undefined;
    if (!context) {
        if (isErrorBoundariesPoc) {
            contextError = new Error(`MenuItem must be rendered within a MenuStateProvider (location: ${parentFileName ?? "not provided"})`);
        }
        else {
            services.errorNotification.recordWarning(`MenuItem must be rendered within a MenuStateProvider (location: ${parentFileName ?? "not provided"})`, {
                subscriberTaskIds: ["1208662729911902"],
            });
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
                <DsysErrorBoundaryWarningOnly error={contextError} services={services}/>
            </MenuItemPresentation>);
});
MenuItemWithWarningTracker.displayName = "MenuItemWithWarningTracker";
