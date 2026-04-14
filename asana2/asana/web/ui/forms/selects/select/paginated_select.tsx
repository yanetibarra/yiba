import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useListboxBase } from "asana/web/ui/forms/selects/base/listbox_base";
import { useListboxState, type ListboxStateArgs, } from "asana/web/ui/forms/selects/composite_context_providers/listbox_state";
import { SelectStateProvider } from "asana/web/ui/forms/selects/composite_context_providers/select_state_provider";
import { PaginatedSelectPresentation, type PaginatedSelectPresentationProps, } from "asana/web/ui/forms/selects/presentation/paginated_select_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface PaginatedSelectProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
    services: UiServiceSet;
    children?: React.ReactNode;
    onHide: ListboxStateArgs["onHide"];
    focusOnMount?: ListboxStateArgs["focusOnMount"];
    selectionType: ListboxStateArgs["selectionType"];
    onLoadMore: PaginatedSelectPresentationProps["onLoadMore"];
    isLoading: PaginatedSelectPresentationProps["isLoading"];
}
export const PaginatedSelect: React.ForwardRefComponent<HTMLDivElement, PaginatedSelectProps> = React.forwardRef<HTMLDivElement, PaginatedSelectProps>(({ className, children, services, onHide, focusOnMount = true, onLoadMore, isLoading, selectionType, ...restProps }, ref) => {
    const state = useListboxState({
        focusOnMount,
        onHide,
        selectionType,
        services,
    });
    const listboxProps = useListboxBase({ state, services, ref, ...restProps });
    return (<SelectStateProvider state={state} services={services}>
                    <PaginatedSelectPresentation {...listboxProps} className={withHighlightSol(cx("PaginatedSelect", className), {
            type: "core",
        })} onLoadMore={onLoadMore} isLoading={isLoading} services={services}>
                        {children}
                    </PaginatedSelectPresentation>
                </SelectStateProvider>);
});
PaginatedSelect.displayName = "PaginatedSelect";
