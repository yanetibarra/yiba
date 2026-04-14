import { Base } from "asana/web/ui/base/base";
import { createComponent, createHook } from "asana/web/ui/base/system";
import type { TypesAs, TypesOptions, TypesProps, TypesHook, Types } from "asana/web/ui/base/types";
export const LiveRegion: Types<LiveRegionOptions> = createComponent<LiveRegionOptions>(props => {
    const htmlProps = useLiveRegion(props);
    return <Base as={props.as ?? defaultElement} {...htmlProps}/>;
});
LiveRegion.displayName = "LiveRegion";
export const useLiveRegion: TypesHook<LiveRegionOptions> = createHook<LiveRegionOptions>(props => {
    const ariaLive = props["aria-live"] ?? "polite";
    const ariaAtomic = ariaLive !== "off" ? props["aria-atomic"] : undefined;
    const attrs = {
        ...props,
        "aria-live": ariaLive,
        "aria-atomic": ariaAtomic,
    };
    return attrs;
});
const defaultElement = "span" as const;
type DefaultElement = typeof defaultElement;
export type LiveRegionOptions<T extends TypesAs = DefaultElement> = TypesOptions<T>;
export type LiveRegionProps<T extends TypesAs = DefaultElement> = TypesProps<LiveRegionOptions<T>>;
