import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useMenuItemBase } from "asana/web/ui/menus/base/menu_item_base";
import { defaultMenuState } from "asana/web/ui/menus/composite_context_providers/menu_state";
import { useMenuStateProvider } from "asana/web/ui/menus/composite_context_providers/menu_state_provider";
import { MenuItemDangerPresentation, type MenuItemDangerPresentationProps, } from "asana/web/ui/menus/presentation/menu_item_danger_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { DsysErrorBoundaryWarningOnly } from "asana/web/ui/util/error_boundary/dsys_error_boundary_warning_only";
import { getSearchableTermFromLabel } from "asana/web/ui/util/type_to_refine/type_to_refine_utils";
import { useUniqueId } from "asana/web/ui/util/unique_id";
import React from "react";
export interface DangerMenuItemProps extends MenuItemDangerPresentationProps {
    className?: string;
    services: UiServiceSet;
    isDisabled?: MenuItemDangerPresentationProps["isDisabled"];
    parentFileName?: string;
    leftIcon?: MenuItemDangerPresentationProps["leftIcon"];
    rightIcon?: MenuItemDangerPresentationProps["rightIcon"];
    description?: MenuItemDangerPresentationProps["description"];
    onItemSelect?: (event: React.UIEvent) => void;
    searchableTerm?: string;
}
export const DangerMenuItem: React.ForwardRefComponent<HTMLDivElement, React.PropsWithChildren<DangerMenuItemProps>> = React.forwardRef<HTMLDivElement, React.PropsWithChildren<DangerMenuItemProps>>(({ className, isDisabled, onItemSelect, id: idProp, leftIcon, children, searchableTerm, services, parentFileName, ...otherProps }, ref) => {
    const errorBoundariesEnabled = services.experiments.enabled("dsys_error_boundaries_menus_selects");
    const defaultId = useUniqueId();
    const id = idProp ?? defaultId;
    const context = useMenuStateProvider();
    let boundaryError: Error | undefined;
    if (!context) {
        const errorMessage = `DangerMenuItem must be rendered within a MenuStateProvider (location: ${parentFileName ?? "not provided"})`;
        if (errorBoundariesEnabled) {
            boundaryError = new Error(errorMessage);
        }
        else {
            services.errorNotification.recordWarning(errorMessage, {
                subscriberTaskIds: ["1208662729911902"],
            });
        }
    }
    const state = context?.state ?? defaultMenuState();
    const menuItemProps = useMenuItemBase({
        ...otherProps,
        searchableTerm: searchableTerm ?? getSearchableTermFromLabel(children),
        onItemFound: state.setActiveId,
        state,
        id,
        onClick: onItemSelect,
        isDisabled,
        services,
        ref,
    });
    return (<MenuItemDangerPresentation {...menuItemProps} leftIcon={leftIcon} className={withHighlightSol(cx("DangerMenuItem", className), { type: "core" })} isDisabled={isDisabled} services={services}>
                {children}
                {errorBoundariesEnabled ? (<DsysErrorBoundaryWarningOnly error={boundaryError} services={services} errorNotificationParams={{
                subscriberTaskIds: ["1208662729911902"],
            }}/>) : null}
            </MenuItemDangerPresentation>);
});
DangerMenuItem.displayName = "DangerMenuItem";
