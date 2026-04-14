import { useFocusReturnItem } from "asana/web/ui/a11y/focus_return/focus_return_item";
import { Base } from "asana/web/ui/base/base";
import { createComponent, createHook } from "asana/web/ui/base/system";
import type { Types, TypesAs, TypesHook, TypesHTMLProps, TypesProps, } from "asana/web/ui/base/types";
import { type CompositeItemOptions, useCompositeItem } from "asana/web/ui/composite/composite_item";
import { useFocusableContext } from "asana/web/ui/focusable_context/focusable_context";
import type { TabStateState } from "asana/web/ui/tabs/state/tab_state";
import { useMergedHandlers } from "asana/web/ui/util/merge_handlers";
import { mergeProps } from "asana/web/ui/util/merge_props";
import { mergeRefs } from "asana/web/ui/util/merge_refs";
import * as UniqueId from "asana/web/ui/util/unique_id";
import React from "react";
type DefaultElement = "div";
export type TabBaseOptions<T extends TypesAs = DefaultElement> = Omit<CompositeItemOptions<T>, "state"> & {
    state: TabStateState;
};
export const useTabBase: TypesHook<TabBaseOptions<DefaultElement>> = createHook<TabBaseOptions>(({ state, ...props }) => {
    const focusableContext = useFocusableContext();
    const { ref: focusReturnItemRef, ...focusReturnItemDomProps } = useFocusReturnItem() || {};
    const defaultId = UniqueId.useUniqueId();
    const id = props.id ?? defaultId;
    const onClick = React.useCallback(() => {
        state.select(id);
    }, [id, state]);
    let attrs: TypesHTMLProps<TabBaseOptions> = {
        ...props,
        id,
        role: "tab",
        "aria-selected": state.selectedId === id,
        onClick: useMergedHandlers(onClick, props.onClick),
        ref: mergeRefs([props.ref, focusableContext?.focusableRef, focusReturnItemRef]),
    };
    attrs = useCompositeItem<DefaultElement>({ state, ...attrs });
    attrs = mergeProps(focusableContext?.domProps ?? {}, focusReturnItemDomProps ?? {}, attrs);
    return attrs;
});
export type TabBaseProps<T extends TypesAs = DefaultElement> = TypesProps<TabBaseOptions<T>>;
export const TabBase: Types<TabBaseOptions<DefaultElement>> = createComponent<TabBaseOptions>(props => {
    const htmlProps = useTabBase(props);
    return <Base {...htmlProps}/>;
});
TabBase.displayName = "TabBase";
