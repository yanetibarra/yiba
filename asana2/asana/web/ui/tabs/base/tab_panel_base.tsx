import { Base } from "asana/web/ui/base/base";
import { createComponent, createHook } from "asana/web/ui/base/system";
import type { Types, TypesAs, TypesHook, TypesHTMLProps, TypesProps, } from "asana/web/ui/base/types";
import { type CollectionItemOptions, useCollectionItem, } from "asana/web/ui/collection/collection_item";
import { useDisclosureContent, type DisclosureContentOptions, } from "asana/web/ui/disclosure/disclosure_content";
import { useDisclosureState } from "asana/web/ui/disclosure/disclosure_state";
import type { TabStateState } from "asana/web/ui/tabs/state/tab_state";
import { mergeRefs } from "asana/web/ui/util/merge_refs";
import * as UniqueId from "asana/web/ui/util/unique_id";
import React from "react";
type DefaultElement = "div";
export const tabForPanel = (panelId: string, panels: string[], items: TabStateState["items"]): string | null => {
    const position = panels.indexOf(panelId);
    if (position === -1) {
        return null;
    }
    return items[position]?.id;
};
type Options<T extends TypesAs = DefaultElement> = Omit<CollectionItemOptions<T>, "state"> & Omit<DisclosureContentOptions<T>, "state"> & {
    state: TabStateState;
};
export const useTabPanelBase: TypesHook<Options<DefaultElement>> = createHook<Options>(({ state, ...props }) => {
    const id = UniqueId.useUniqueId();
    const ref = React.useRef<HTMLDivElement>(null);
    const tabId = React.useMemo(() => tabForPanel(id, state.panels.items.map(i => i.id), state.items), [id, state.panels.items, state.items]);
    const isSelected = !!tabId && tabId === state.selectedId;
    let attrs: TypesHTMLProps<Options> = {
        ...props,
        id,
        "aria-labelledby": isSelected ? tabId : undefined,
        role: "tabpanel",
        ref: props.ref ? mergeRefs([props.ref, ref]) : ref,
    };
    const getItem = React.useCallback((item: TabStateState["panels"]["items"][number]) => {
        return { ...item, id, tabId };
    }, [id, tabId]);
    attrs = useCollectionItem({
        ...attrs,
        state: state.panels,
        getItem,
    });
    const disclosureState = useDisclosureState({ open: isSelected });
    attrs = useDisclosureContent({
        ...attrs,
        state: disclosureState,
    });
    return attrs;
});
export type TabPanelBaseProps<T extends TypesAs = DefaultElement> = TypesProps<Options<T>>;
export const TabPanelBase: Types<Options<DefaultElement>> = createComponent<Options>(props => {
    const htmlProps = useTabPanelBase(props);
    return <Base {...htmlProps}/>;
});
TabPanelBase.displayName = "TabPanelBase";
