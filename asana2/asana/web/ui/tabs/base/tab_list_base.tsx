import { Base } from "asana/web/ui/base/base";
import { createComponent, createHook } from "asana/web/ui/base/system";
import type { Types, TypesAs, TypesHook, TypesHTMLProps, TypesProps, } from "asana/web/ui/base/types";
import { useComposite, type CompositeOptions } from "asana/web/ui/composite/composite";
import type { TabStateState } from "asana/web/ui/tabs/state/tab_state";
type DefaultElement = "div";
export type TabListBaseOptions<T extends TypesAs = DefaultElement> = Omit<CompositeOptions<T>, "state"> & {
    state: TabStateState;
};
export const useTabListBase: TypesHook<TabListBaseOptions<DefaultElement>> = createHook<TabListBaseOptions>(({ state, ...props }) => {
    let attrs: TypesHTMLProps<TabListBaseOptions> = {
        ...props,
        "aria-orientation": state.orientation,
        role: "tablist",
    };
    attrs = useComposite({ state, ...attrs });
    return attrs;
});
export type TabListBaseProps<T extends TypesAs = DefaultElement> = TypesProps<TabListBaseOptions<T>>;
export const TabListBase: Types<TabListBaseOptions<DefaultElement>> = createComponent<TabListBaseOptions>(props => {
    const htmlProps = useTabListBase(props);
    return <Base {...htmlProps}/>;
});
TabListBase.displayName = "TabListBase";
