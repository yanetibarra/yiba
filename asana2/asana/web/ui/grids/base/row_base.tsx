import { Base } from "asana/web/ui/base/base";
import { createComponent, createHook } from "asana/web/ui/base/system";
import type { Types, TypesAs, TypesHook, TypesOptions, TypesProps } from "asana/web/ui/base/types";
import { useCompositeRow } from "asana/web/ui/composite/composite_row";
import type { GridStateState } from "asana/web/ui/grids/state/grid_state";
import React from "react";
export interface RowBaseOptions<T extends TypesAs = "div"> extends TypesOptions<T> {
    state: GridStateState;
}
export type RowBaseProps<T extends TypesAs = "div"> = TypesProps<RowBaseOptions<T>>;
export const useRowBase: TypesHook<RowBaseOptions> = createHook<RowBaseOptions>(props => {
    const { state, role = "row", ...options } = props;
    return useCompositeRow({ state, role, ...options });
});
export const RowBase: Types<RowBaseOptions> = createComponent<RowBaseOptions>(props => {
    const htmlProps = useRowBase(props);
    return <Base {...htmlProps}/>;
});
RowBase.displayName = "RowBase";
