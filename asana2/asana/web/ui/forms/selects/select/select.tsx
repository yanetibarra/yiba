import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useListboxBase } from "asana/web/ui/forms/selects/base/listbox_base";
import { useListboxState, type ListboxStateArgs, } from "asana/web/ui/forms/selects/composite_context_providers/listbox_state";
import { SelectStateProvider } from "asana/web/ui/forms/selects/composite_context_providers/select_state_provider";
import { SelectPresentation } from "asana/web/ui/forms/selects/presentation/select_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import DsysErrorBoundary from "asana/web/ui/util/error_boundary/dsys_error_boundary";
import { TypeToRefineContext } from "asana/web/ui/util/type_to_refine/type_to_refine_context";
import React from "react";
export type SelectItemElement = React.ReactElement<{
    onItemSelect?: (event: React.UIEvent) => void;
}>;
export interface SelectProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
    services: UiServiceSet;
    children?: React.ReactNode;
    onHide: ListboxStateArgs["onHide"];
    focusOnMount?: ListboxStateArgs["focusOnMount"];
    selectionType: ListboxStateArgs["selectionType"];
}
export const Select: React.ForwardRefComponent<HTMLDivElement, SelectProps> = React.forwardRef<HTMLDivElement, SelectProps>(({ services, className, focusOnMount = true, onHide, selectionType, children, ...restProps }, ref) => {
    const state = useListboxState({
        focusOnMount,
        onHide,
        selectionType,
        services,
    });
    const listboxProps = useListboxBase({ state, services, ref, ...restProps });
    const isErrorBoundariesPoc = services.experiments.enabled("dsys_error_boundaries_poc");
    return (<SelectStateProvider state={state} services={services}>
                <TypeToRefineContext services={services}>
                    <SelectPresentation {...listboxProps} services={services} className={withHighlightSol(cx("Select", className), { type: "core" })}>
                        {isErrorBoundariesPoc ? (<DsysErrorBoundary fallback={<div>Error</div>} services={services}>
                                {children}
                            </DsysErrorBoundary>) : (children)}
                    </SelectPresentation>
                </TypeToRefineContext>
            </SelectStateProvider>);
});
Select.displayName = "Select";
