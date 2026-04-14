import { Base } from "asana/web/ui/base/base";
import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesOptions } from "asana/web/ui/base/types";
import React from "react";
export interface LegendBaseProps extends React.HTMLAttributes<HTMLLegendElement> {
}
type Options = TypesOptions<"legend"> & LegendBaseProps;
export const LegendBase: Types<Options> = createComponent<Options>(props => {
    return <Base {...props} as="legend"/>;
});
LegendBase.displayName = "LegendBase";
