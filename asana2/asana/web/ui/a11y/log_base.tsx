import { type LiveRegionOptions, useLiveRegion } from "asana/web/ui/a11y/live_region";
import { Base } from "asana/web/ui/base/base";
import { createComponent, createHook } from "asana/web/ui/base/system";
import type { Types, TypesAs, TypesHook, TypesProps } from "asana/web/ui/base/types";
type DefaultElement = "div";
type RequireAccessibleName = {
    "aria-label": string;
} | {
    "aria-labelledby": string;
};
export type LogBaseOptions<T extends TypesAs = DefaultElement> = LiveRegionOptions<T> & RequireAccessibleName;
export type LogBaseProps<T extends TypesAs = DefaultElement> = TypesProps<LogBaseOptions<T>>;
export const useLogBase: TypesHook<LogBaseOptions> = createHook<LogBaseOptions>(props => {
    const liveRegionProps = useLiveRegion(props);
    return {
        ...liveRegionProps,
        role: "log",
    };
});
export const LogBase: Types<LogBaseOptions> = createComponent<LogBaseOptions>(props => {
    const htmlProps = useLogBase(props);
    return <Base {...htmlProps}/>;
});
LogBase.displayName = "LogBase";
