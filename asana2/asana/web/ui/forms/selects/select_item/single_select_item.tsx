import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useOptionItemBase } from "asana/web/ui/forms/selects/base/option_item_base";
import { defaultListboxState } from "asana/web/ui/forms/selects/composite_context_providers/listbox_state";
import { useSelectStateProvider } from "asana/web/ui/forms/selects/composite_context_providers/select_state_provider";
import { SingleSelectItemPresentation, type SingleSelectItemPresentationProps, } from "asana/web/ui/forms/selects/presentation/single_select_item_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { DsysErrorBoundaryWarningOnly } from "asana/web/ui/util/error_boundary/dsys_error_boundary_warning_only";
import { getSearchableTermFromLabel } from "asana/web/ui/util/type_to_refine/type_to_refine_utils";
import { useUniqueId } from "asana/web/ui/util/unique_id";
import React from "react";
export type SingleSelectItemItemIcon = React.ReactElement<{
    className?: string;
}>;
export interface SingleSelectItemProps extends SingleSelectItemPresentationProps {
    className?: string;
    services: UiServiceSet;
    parentFileName?: string;
    searchableTerm?: string;
    onItemSelect?: () => void;
    id?: string;
    isSelected: SingleSelectItemPresentationProps["isSelected"];
    isDisabled?: SingleSelectItemPresentationProps["isDisabled"];
    rightIcon?: SingleSelectItemPresentationProps["rightIcon"];
    description?: SingleSelectItemPresentationProps["description"];
}
export const SingleSelectItem: React.ForwardRefComponent<HTMLDivElement, React.PropsWithChildren<SingleSelectItemProps>> = React.forwardRef<HTMLDivElement, React.PropsWithChildren<SingleSelectItemProps>>(({ className, onItemSelect, isSelected, children, searchableTerm, isDisabled, id: idProp, services, parentFileName, ...otherProps }, ref) => {
    const errorBoundariesEnabled = services.experiments.enabled("dsys_error_boundaries_menus_selects");
    const defaultId = useUniqueId();
    const id = idProp ?? defaultId;
    const context = useSelectStateProvider();
    let boundaryError: Error | undefined;
    if (!context) {
        const errorMessage = `SingleSelectItem must be rendered within a SelectStateProvider (location: ${parentFileName ?? "not provided"})`;
        if (errorBoundariesEnabled) {
            boundaryError = new Error(errorMessage);
        }
        else {
            services.errorNotification.recordWarning(errorMessage, {
                subscriberTaskIds: ["1208907101531817"],
            });
        }
    }
    const state = context?.state ?? defaultListboxState("single");
    const selectItemProps = useOptionItemBase({
        ...otherProps,
        searchableTerm: searchableTerm ?? getSearchableTermFromLabel(children),
        onItemFound: state.setActiveId,
        isDisabled,
        state,
        id,
        onItemSelect,
        isSelected,
        services,
        ref,
    });
    return (<SingleSelectItemPresentation {...selectItemProps} className={withHighlightSol(cx("SingleSelectItem", className), { type: "core" })} isSelected={isSelected} isDisabled={isDisabled} services={services}>
                {children}
                {errorBoundariesEnabled ? (<DsysErrorBoundaryWarningOnly error={boundaryError} services={services} errorNotificationParams={{
                subscriberTaskIds: ["1208662729911902"],
            }}/>) : null}
            </SingleSelectItemPresentation>);
});
SingleSelectItem.displayName = "SingleSelectItem";
