import { Base } from "asana/web/ui/base/base";
import { createComponent, createHook } from "asana/web/ui/base/system";
import type { TypesAs, TypesOptions, Types, TypesHook } from "asana/web/ui/base/types";
const MIN_VALUE = 0;
const MAX_VALUE = 100;
const clamp = (min: number, max: number) => (x: number) => Math.max(min, Math.min(max, x));
export interface MeterBaseOptions<T extends TypesAs = "div"> extends TypesOptions<T> {
    percentage?: number;
}
export const useMeterBase: TypesHook<MeterBaseOptions> = createHook<MeterBaseOptions>(({ percentage = MIN_VALUE, ...props }) => ({
    ...props,
    "aria-valuemin": MIN_VALUE,
    "aria-valuemax": MAX_VALUE,
    "aria-valuenow": clamp(MIN_VALUE, MAX_VALUE)(percentage),
    role: "meter",
}));
export const MeterBase: Types<MeterBaseOptions> = createComponent(props => (<Base {...useMeterBase(props)}/>));
MeterBase.displayName = "MeterBase";
