import { Base } from "asana/web/ui/base/base";
import { createComponent, createHook } from "asana/web/ui/base/system";
import type { TypesAs, TypesHook, TypesProps } from "asana/web/ui/base/types";
import { useGridcellBase, type GridcellBaseOptions } from "asana/web/ui/grids/base/gridcell_base";
import React from "react";
export type RowheaderBaseOptions<T extends TypesAs = "div"> = GridcellBaseOptions<T>;
export type RowheaderBaseProps<T extends TypesAs = "div"> = TypesProps<RowheaderBaseOptions<T>>;
export const useRowheaderBase: TypesHook<RowheaderBaseOptions> = createHook<RowheaderBaseOptions>(props => {
    return useGridcellBase({ ...props, role: "rowheader" });
});
export const RowheaderBase: React.FC<RowheaderBaseProps> = createComponent<RowheaderBaseOptions>(props => {
    const htmlProps = useRowheaderBase(props);
    return <Base {...htmlProps}/>;
});
RowheaderBase.displayName = "RowheaderBase";
