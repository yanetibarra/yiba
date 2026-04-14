import { Base } from "asana/web/ui/base/base";
import { createComponent, createHook } from "asana/web/ui/base/system";
import type { TypesAs, TypesOptions, Types, TypesHook } from "asana/web/ui/base/types";
export interface DeterminateLoadingIndicatorBaseOptions<T extends TypesAs = "div"> extends TypesOptions<T> {
    percentage?: number;
}
const useDeterminateLoadingIndicatorBase: TypesHook<DeterminateLoadingIndicatorBaseOptions> = createHook<DeterminateLoadingIndicatorBaseOptions>(({ percentage, ...props }) => ({
    ...props,
    "aria-valuemin": 0,
    "aria-valuemax": 100,
    "aria-valuenow": percentage,
    role: "progressbar",
}));
export const DeterminateLoadingIndicatorBase: Types<DeterminateLoadingIndicatorBaseOptions> = createComponent(props => <Base {...useDeterminateLoadingIndicatorBase(props)}/>);
DeterminateLoadingIndicatorBase.displayName = "DeterminateLoadingIndicatorBase";
