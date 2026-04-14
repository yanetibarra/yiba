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
export interface DeprecatedDisabledSingleSelectItemProps extends Omit<SingleSelectItemPresentationProps, "isDisabled" | "isSelected"> {
    className?: string;
    id?: string;
    isSelected?: boolean;
    searchableTerm?: string;
    parentFileName?: string;
}
export const DeprecatedDisabledSingleSelectItem: React.ForwardRefComponent<HTMLDivElement, React.PropsWithChildren<DeprecatedDisabledSingleSelectItemProps>> = React.forwardRef<HTMLDivElement, React.PropsWithChildren<DeprecatedDisabledSingleSelectItemProps>>(({ className, children, searchableTerm, services, isSelected, id: idProp, parentFileName, ...otherProps }, ref) => {
    const errorBoundariesEnabled = services.experiments.enabled("dsys_error_boundaries_menus_selects");
    const defaultId = useUniqueId();
    const id = idProp ?? defaultId;
    const context = useSelectStateProvider();
    let boundaryError: Error | undefined;
    if (!context) {
        const errorMessage = `DeprecatedDisabledSingleSelectItem must be rendered within a SelectStateProvider (location: ${parentFileName ?? "not provided"})`;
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
    const optionProps = useOptionItemBase({
        ...otherProps,
        searchableTerm: searchableTerm ?? getSearchableTermFromLabel(children),
        onItemFound: state.setActiveId,
        isDisabled: true,
        state,
        id,
        isSelected,
        services,
        ref,
    });
    return (<SingleSelectItemPresentation {...optionProps} className={withHighlightSol(cx("DeprecatedDisabledSingleSelectItem", className), {
            type: "deprecated",
        })} isSelected={!!isSelected} isDisabled services={services}>
                {children}
                {errorBoundariesEnabled ? (<DsysErrorBoundaryWarningOnly error={boundaryError} services={services} errorNotificationParams={{
                subscriberTaskIds: ["1208662729911902"],
            }}/>) : null}
            </SingleSelectItemPresentation>);
});
DeprecatedDisabledSingleSelectItem.displayName = "DeprecatedDisabledSingleSelectItem";
