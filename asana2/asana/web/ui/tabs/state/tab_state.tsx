import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { type CollectionStateState, useCollectionState, } from "asana/web/ui/collection/collection_state";
import { type CompositeStateState, useCompositeState, type CompositeStateProps, } from "asana/web/ui/composite/composite_state";
import { createStateValueComponent } from "asana/web/ui/util/create_state_value_component";
import React from "react";
type TabListOrientation = "horizontal" | "vertical";
export interface TabStateProps extends Pick<CompositeStateProps, "orientation"> {
    selectedId?: string | null;
    orientation?: TabListOrientation;
    services: UiServiceSet;
}
type Panel = CollectionStateState["items"][number] & {
    id: string;
    tabId?: string | null;
};
export interface TabStateState extends Omit<CompositeStateState, "orientation"> {
    orientation: TabListOrientation;
    selectedId?: string | null;
    select: (selectedId: string) => void;
    panels: CollectionStateState<Panel>;
}
export function useTabState({ services, selectedId: defaultSelectedId, orientation = "horizontal", }: TabStateProps): TabStateState {
    const [selectedId, setSelectedId] = React.useState<TabStateState["selectedId"]>(defaultSelectedId);
    const panels = useCollectionState<Panel>();
    const composite = useCompositeState({
        orientation,
    });
    React.useEffect(() => {
        composite.setActiveId(selectedId);
    }, []);
    React.useEffect(() => {
        if (selectedId !== undefined) {
            return;
        }
        const activeTab = composite.items.find(item => item.id === composite.activeId);
        if (activeTab) {
            setSelectedId(activeTab.id);
            return;
        }
        setSelectedId(composite.items[0]?.id);
    }, [selectedId, setSelectedId, composite.activeId, composite.items]);
    const select: TabStateState["select"] = React.useCallback((id: string) => {
        composite.move(id);
        setSelectedId(id);
    }, [composite, setSelectedId]);
    return {
        ...composite,
        orientation,
        panels,
        select,
        selectedId,
    };
}
export const TabState: React.MemoExoticComponent<({ children, ...props }: TabStateProps & {
    children: (state: TabStateState) => React.ReactNode;
}) => JSX.Element> = createStateValueComponent(useTabState);
TabState.displayName = "TabState";
