import { Base } from "asana/web/ui/base/base";
import { createComponent, createHook } from "asana/web/ui/base/system";
import type { TypesAs, TypesProps, Types, TypesHook } from "asana/web/ui/base/types";
import { type CompositeOptions, useComposite } from "asana/web/ui/composite/composite";
import type { ToolbarStateState } from "asana/web/ui/toolbar/toolbar_state";
export type ToolbarBaseOptions<T extends TypesAs = "div"> = Omit<CompositeOptions<T>, "state"> & {
    state: ToolbarStateState;
};
export const useToolbarBase: TypesHook<ToolbarBaseOptions> = createHook<ToolbarBaseOptions>(props => {
    const attrs = useComposite(props);
    return {
        ...attrs,
        role: "toolbar",
        "aria-orientation": props.state.orientation,
    };
});
export type ToolbarBaseProps<T extends TypesAs = "div"> = TypesProps<ToolbarBaseOptions<T>>;
export const ToolbarBase: Types<ToolbarBaseOptions> = createComponent<ToolbarBaseOptions>(props => {
    const htmlProps = useToolbarBase(props);
    return <Base {...htmlProps}/>;
});
ToolbarBase.displayName = "ToolbarBase";
