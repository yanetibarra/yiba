import { Base } from "asana/web/ui/base/base";
import { createComponent, createHook } from "asana/web/ui/base/system";
import type { TypesAs, TypesOptions, TypesProps, Types, TypesHook } from "asana/web/ui/base/types";
type DefaultElement = "div";
export interface SliderBaseOptions<T extends TypesAs = DefaultElement> extends TypesOptions<T> {
}
export type SliderBaseProps<T extends TypesAs = DefaultElement> = TypesProps<SliderBaseOptions<T>>;
export const useSliderBase: TypesHook<SliderBaseOptions> = createHook<SliderBaseOptions>(domProps => {
    return {
        role: "slider",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        ...domProps,
    };
});
export const SliderBase: Types<SliderBaseOptions> = createComponent<SliderBaseOptions>(props => {
    const htmlProps = useSliderBase(props);
    return <Base {...htmlProps}/>;
});
SliderBase.displayName = "SliderBase";
