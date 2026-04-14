import type CoreServiceSet from "asana/web/service_sets/core_service_set";
import { Base } from "asana/web/ui/base/base";
import { createComponent, createHook } from "asana/web/ui/base/system";
import type { TypesAs, Types, TypesHook } from "asana/web/ui/base/types";
import { type CompositeItemOptions, useCompositeItem } from "asana/web/ui/composite/composite_item";
import type { ToolbarStateState } from "asana/web/ui/toolbar/toolbar_state";
export const ToolbarItemBase: Types<ToolbarItemBaseOptions> = createComponent<ToolbarItemBaseOptions>(props => {
    if (!props.state || Object.keys(props.state).length === 0) {
        delete props.state;
        return <Base {...props} tabIndex={-1}/>;
    }
    const htmlProps = useToolbarItemBase(props);
    return <Base {...htmlProps}/>;
});
ToolbarItemBase.displayName = "ToolbarItemBase";
export const useToolbarItemBase: TypesHook<CompositeItemOptions> = createHook<CompositeItemOptions>(props => {
    const attrs = useCompositeItem(props);
    return {
        ...attrs,
    };
});
export type ToolbarItemBaseOptions<T extends TypesAs = "div"> = Omit<CompositeItemOptions<T>, "state"> & {
    state?: ToolbarStateState;
    services: CoreServiceSet;
};
