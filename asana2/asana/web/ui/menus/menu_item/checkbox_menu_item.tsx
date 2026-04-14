import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useMenuItemCheckboxBase } from "asana/web/ui/menus/base/menu_item_checkbox_base";
import { defaultMenuState } from "asana/web/ui/menus/composite_context_providers/menu_state";
import { useMenuStateProvider } from "asana/web/ui/menus/composite_context_providers/menu_state_provider";
import { CheckboxMenuItemPresentation, type CheckboxMenuItemPresentationProps, } from "asana/web/ui/menus/presentation/checkbox_menu_item_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { DsysErrorBoundaryWarningOnly } from "asana/web/ui/util/error_boundary/dsys_error_boundary_warning_only";
import { getSearchableTermFromLabel } from "asana/web/ui/util/type_to_refine/type_to_refine_utils";
import React from "react";
export type CheckboxMenuItemItemIcon = React.ReactElement<{
    className?: string;
}>;
export interface CheckboxMenuItemProps extends CheckboxMenuItemPresentationProps {
    className?: string;
    services: UiServiceSet;
    parentFileName?: string;
    isSelected: CheckboxMenuItemPresentationProps["isSelected"];
    isDisabled?: CheckboxMenuItemPresentationProps["isDisabled"];
    rightIcon?: CheckboxMenuItemPresentationProps["rightIcon"];
    description?: CheckboxMenuItemPresentationProps["description"];
    onItemSelect?: () => void;
    searchableTerm?: string;
}
export const CheckboxMenuItem: React.ForwardRefComponent<HTMLDivElement, React.PropsWithChildren<CheckboxMenuItemProps>> = React.forwardRef<HTMLDivElement, React.PropsWithChildren<CheckboxMenuItemProps>>(({ className, onItemSelect, isSelected, id: idProp, isDisabled, children, searchableTerm, services, parentFileName, ...otherProps }, ref) => {
    const errorBoundariesEnabled = services.experiments.enabled("dsys_error_boundaries_menus_selects");
    const context = useMenuStateProvider();
    let boundaryError: Error | undefined;
    if (!context) {
        const errorMessage = `CheckboxMenuItem must be rendered within a MenuStateProvider (location: ${parentFileName ?? "not provided"})`;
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
    const menuItemProps = useMenuItemCheckboxBase({
        ...otherProps,
        ref,
        state,
        isSelected,
        isDisabled,
        onItemSelect,
        services,
        searchableTerm: searchableTerm ?? getSearchableTermFromLabel(children),
    });
    return (<CheckboxMenuItemPresentation {...menuItemProps} className={withHighlightSol(cx("CheckboxMenuItem", className), { type: "core" })} isSelected={isSelected} isDisabled={isDisabled} services={services}>
                {children}
                {errorBoundariesEnabled ? (<DsysErrorBoundaryWarningOnly error={boundaryError} services={services} errorNotificationParams={{
                subscriberTaskIds: ["1208662729911902"],
            }}/>) : null}
            </CheckboxMenuItemPresentation>);
});
CheckboxMenuItem.displayName = "CheckboxMenuItem";
