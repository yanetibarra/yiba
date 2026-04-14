import { Base } from "asana/web/ui/base/base";
import { createComponent, createHook } from "asana/web/ui/base/system";
import type { TypesAs, TypesOptions, TypesProps, TypesHook, Types } from "asana/web/ui/base/types";
import { useComposite } from "asana/web/ui/composite/composite";
import type { GridStateState } from "asana/web/ui/grids/state/grid_state";
export interface GridBaseOptions<T extends TypesAs = "div"> extends TypesOptions<T> {
    state: GridStateState;
}
export type GridBaseProps<T extends TypesAs = "div"> = TypesProps<GridBaseOptions<T>>;
export const useGridBase: TypesHook<GridBaseOptions> = createHook<GridBaseOptions>(props => {
    const { state, ...options } = props;
    return useComposite({
        state,
        role: "grid",
        "aria-rowcount": state.rows,
        "aria-colcount": state.columns,
        ...options,
    });
});
export const GridBase: Types<GridBaseOptions> = createComponent<GridBaseOptions>(props => {
    const htmlProps = useGridBase(props);
    return <Base {...htmlProps}/>;
});
GridBase.displayName = "GridBase";
