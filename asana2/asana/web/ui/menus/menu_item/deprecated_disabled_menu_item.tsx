import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useMenuItemBase } from "asana/web/ui/menus/base/menu_item_base";
import { defaultMenuState } from "asana/web/ui/menus/composite_context_providers/menu_state";
import { useMenuStateProvider } from "asana/web/ui/menus/composite_context_providers/menu_state_provider";
import { MenuItemPresentation, type MenuItemPresentationProps, } from "asana/web/ui/menus/presentation/menu_item_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { DsysErrorBoundaryWarningOnly } from "asana/web/ui/util/error_boundary/dsys_error_boundary_warning_only";
import { getSearchableTermFromLabel } from "asana/web/ui/util/type_to_refine/type_to_refine_utils";
import React from "react";
export type DeprecatedDisabledMenuItemItemIcon = React.ReactElement<{
    className?: string;
}>;
export interface DeprecatedDisabledMenuItemProps extends Omit<MenuItemPresentationProps, "isDisabled" | "isSelectable"> {
    className?: string;
    services: UiServiceSet;
    searchableTerm?: string;
    parentFileName?: string;
}
export const DeprecatedDisabledMenuItem: React.ForwardRefComponent<HTMLDivElement, React.PropsWithChildren<DeprecatedDisabledMenuItemProps>> = React.forwardRef<HTMLDivElement, React.PropsWithChildren<DeprecatedDisabledMenuItemProps>>(({ className, children, services, searchableTerm, parentFileName, ...otherProps }, ref) => {
    const errorBoundariesEnabled = services.experiments.enabled("dsys_error_boundaries_menus_selects");
    const context = useMenuStateProvider();
    let boundaryError: Error | undefined;
    if (!context) {
        const errorMessage = `DeprecatedDisabledMenuItem must be rendered within a MenuStateProvider (location: ${parentFileName ?? "not provided"})`;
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
        state,
        isDisabled: true,
        services,
        ref,
        searchableTerm: searchableTerm ?? getSearchableTermFromLabel(children),
        onItemFound: state.setActiveId,
    });
    return (<MenuItemPresentation {...menuItemProps} className={withHighlightSol(cx("DeprecatedDisabledMenuItem", className), {
            type: "deprecated",
        })} isDisabled services={services}>
                {children}
                {errorBoundariesEnabled ? (<DsysErrorBoundaryWarningOnly error={boundaryError} services={services} errorNotificationParams={{
                subscriberTaskIds: ["1208662729911902"],
            }}/>) : null}
            </MenuItemPresentation>);
});
DeprecatedDisabledMenuItem.displayName = "DeprecatedDisabledMenuItem";
