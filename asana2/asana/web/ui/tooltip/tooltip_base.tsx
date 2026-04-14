import { Base } from "asana/web/ui/base/base";
import { createComponent, createHook } from "asana/web/ui/base/system";
import type { TypesAs, TypesOptions, TypesProps, Types, TypesHook } from "asana/web/ui/base/types";
type DefaultElement = "div";
export interface TooltipBaseOptions<T extends TypesAs = DefaultElement> extends TypesOptions<T> {
}
export const useTooltipBase: TypesHook<TooltipBaseOptions> = createHook<TooltipBaseOptions>(domProps => {
    return {
        role: "tooltip",
        ...domProps,
    };
});
export type TooltipBaseProps<T extends TypesAs = DefaultElement> = TypesProps<TooltipBaseOptions<T>>;
export const TooltipBase: Types<TooltipBaseOptions> = createComponent<TooltipBaseOptions>(props => {
    const htmlProps = useTooltipBase(props);
    return <Base {...htmlProps}/>;
});
TooltipBase.displayName = "TooltipBase";
