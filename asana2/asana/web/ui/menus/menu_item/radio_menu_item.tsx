import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useMenuItemRadioBase } from "asana/web/ui/menus/base/menu_item_radio_base";
import { defaultMenuState } from "asana/web/ui/menus/composite_context_providers/menu_state";
import { useMenuStateProvider } from "asana/web/ui/menus/composite_context_providers/menu_state_provider";
import { RadioMenuItemPresentation, type RadioMenuItemPresentationProps, } from "asana/web/ui/menus/presentation/radio_menu_item_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { DsysErrorBoundaryWarningOnly } from "asana/web/ui/util/error_boundary/dsys_error_boundary_warning_only";
import { getSearchableTermFromLabel } from "asana/web/ui/util/type_to_refine/type_to_refine_utils";
import React from "react";
export type RadioMenuItemItemIcon = React.ReactElement<{
    className?: string;
}>;
export interface RadioMenuItemProps extends RadioMenuItemPresentationProps {
    className?: string;
    services: UiServiceSet;
    children?: React.ReactNode;
    parentFileName?: string;
    isDisabled?: RadioMenuItemPresentationProps["isDisabled"];
    isSelected: RadioMenuItemPresentationProps["isSelected"];
    rightIcon?: RadioMenuItemPresentationProps["rightIcon"];
    description?: RadioMenuItemPresentationProps["description"];
    onItemSelect?: () => void;
    searchableTerm?: string;
}
export const RadioMenuItem: React.ForwardRefComponent<HTMLDivElement, React.PropsWithChildren<RadioMenuItemProps>> = React.forwardRef<HTMLDivElement, React.PropsWithChildren<RadioMenuItemProps>>(({ className, isSelected, children, onItemSelect, searchableTerm, isDisabled, services, parentFileName, ...otherProps }, ref) => {
    const errorBoundariesEnabled = services.experiments.enabled("dsys_error_boundaries_menus_selects");
    const context = useMenuStateProvider();
    let boundaryError: Error | undefined;
    if (!context) {
        const errorMessage = `RadioMenuItem must be rendered within a MenuStateProvider (location: ${parentFileName ?? "not provided"})`;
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
    const menuItemProps = useMenuItemRadioBase({
        ...otherProps,
        ref,
        state,
        isSelected,
        isDisabled,
        onItemSelect,
        services,
        searchableTerm: searchableTerm ?? getSearchableTermFromLabel(children),
    });
    return (<RadioMenuItemPresentation {...menuItemProps} className={withHighlightSol(cx("RadioMenuItem", className), { type: "core" })} isSelected={isSelected} isDisabled={isDisabled} services={services}>
                {children}
                {errorBoundariesEnabled ? (<DsysErrorBoundaryWarningOnly error={boundaryError} services={services} errorNotificationParams={{
                subscriberTaskIds: ["1208662729911902"],
            }}/>) : null}
            </RadioMenuItemPresentation>);
});
RadioMenuItem.displayName = "RadioMenuItem";
