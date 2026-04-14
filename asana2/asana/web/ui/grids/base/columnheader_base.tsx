import { Base } from "asana/web/ui/base/base";
import { createComponent, createHook } from "asana/web/ui/base/system";
import type { TypesAs, TypesHook, TypesProps } from "asana/web/ui/base/types";
import { useGridcellBase, type GridcellBaseOptions } from "asana/web/ui/grids/base/gridcell_base";
import React from "react";
export type ColumnheaderBaseOptions<T extends TypesAs = "div"> = GridcellBaseOptions<T> & {
    sortDirection?: "ascending" | "descending";
};
export type ColumnheaderBaseProps<T extends TypesAs = "div"> = TypesProps<ColumnheaderBaseOptions<T>>;
export const useColumnheaderBase: TypesHook<ColumnheaderBaseOptions> = createHook<ColumnheaderBaseOptions>(({ sortDirection, ...props }) => {
    return useGridcellBase({
        ...props,
        role: "columnheader",
        "aria-sort": sortDirection,
    });
});
export const ColumnheaderBase: React.FC<ColumnheaderBaseProps> = createComponent<ColumnheaderBaseOptions>(props => {
    const htmlProps = useColumnheaderBase(props);
    return <Base {...htmlProps}/>;
});
ColumnheaderBase.displayName = "ColumnheaderBase";
