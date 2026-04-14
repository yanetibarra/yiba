import { Base } from "asana/web/ui/base/base";
import { createComponent, createHook } from "asana/web/ui/base/system";
import type { TypesAs, TypesOptions, TypesProps, Types, TypesHook } from "asana/web/ui/base/types";
type DefaultElement = "div";
export type AriaHiddenProps<T extends TypesAs = DefaultElement> = TypesProps<UseAriaHiddenOptions<T>>;
export type UseAriaHiddenOptions<T extends TypesAs = DefaultElement> = TypesOptions<T>;
export const useAriaHidden: TypesHook<UseAriaHiddenOptions> = createHook<UseAriaHiddenOptions>(options => {
    const domProps = options;
    return {
        ...domProps,
        "aria-hidden": true,
    };
});
export const AriaHidden: Types<UseAriaHiddenOptions> = createComponent<UseAriaHiddenOptions>(props => {
    const htmlProps = useAriaHidden(props);
    return <Base {...htmlProps}/>;
});
AriaHidden.displayName = "AriaHidden";
