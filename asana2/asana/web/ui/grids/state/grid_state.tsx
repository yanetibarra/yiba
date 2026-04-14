import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { type CompositeStateState, useCompositeState, type CompositeStateProps, } from "asana/web/ui/composite/composite_state";
import { createStateValueComponent } from "asana/web/ui/util/create_state_value_component";
import type React from "react";
import { useMemo } from "react";
export interface GridStateProps extends Pick<CompositeStateProps, "defaultActiveId" | "focusLoop" | "focusWrap"> {
    services: UiServiceSet;
}
export interface GridStateState extends CompositeStateState {
    rows: number;
    columns: number;
    services: UiServiceSet;
}
export function useGridState({ services, ...options }: GridStateProps): GridStateState {
    const state = useCompositeState({
        orientation: "both",
        ...options,
    });
    const numItems = state.items.length;
    const { rows, columns } = useMemo(() => {
        const rows = new Set(state.items.map(item => item.rowId)).size;
        const columns = numItems / rows;
        return { rows, columns };
    }, [numItems, state.items]);
    return useMemo(() => {
        return {
            ...state,
            rows,
            columns,
            services,
        };
    }, [columns, rows, services, state]);
}
export const GridState: React.MemoExoticComponent<({ children, ...props }: GridStateProps & {
    children: (state: GridStateState) => React.ReactNode;
}) => JSX.Element> = createStateValueComponent(useGridState);
GridState.displayName = "GridState";
