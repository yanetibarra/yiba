import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useCompositeState, type CompositeStateState, } from "asana/web/ui/composite/composite_state";
import { useMenuStateProvider } from "asana/web/ui/menus/composite_context_providers/menu_state_provider";
import * as Functions from "luna/web/tsutil/functions";
import React from "react";
export type MenuState = CompositeStateState & {
    lastHoveredId?: string | null;
    setLastHoveredId: (id: string | null) => void;
    hide: () => void;
    hideAll: () => void;
};
export interface MenuStateArgs {
    services: UiServiceSet;
    focusOnMount: boolean;
    onHide: () => void;
    orientation?: CompositeStateState["orientation"];
}
export const useMenuState = ({ focusOnMount, onHide, orientation = "both", }: MenuStateArgs): MenuState => {
    const [lastHoveredId, setLastHoveredId] = React.useState<string | null>();
    const context = useMenuStateProvider();
    const hideAll = context ? context.state.hideAll : onHide;
    const state = useCompositeState({
        defaultActiveId: focusOnMount ? undefined : null,
        focusLoop: true,
        orientation,
    });
    const { items, move, first } = state;
    const firstId = first();
    const hasItems = items.length > 0;
    React.useEffect(() => {
        if (hasItems && focusOnMount) {
            move(firstId);
        }
    }, [hasItems, focusOnMount, move, firstId]);
    return {
        ...state,
        lastHoveredId,
        setLastHoveredId,
        hide: onHide,
        hideAll,
    };
};
export const defaultMenuState = (): MenuState => ({
    activeId: null,
    setActiveId: Functions.noop,
    focusLoop: false,
    focusWrap: false,
    focusShift: false,
    items: [],
    setItems: Functions.noop,
    registerItem: Functions.noop,
    baseRef: { current: null },
    virtualFocus: false,
    orientation: "vertical",
    rtl: false,
    move: Functions.noop,
    next: Functions.noop,
    previous: Functions.noop,
    first: Functions.noop,
    last: Functions.noop,
    up: Functions.noop,
    down: Functions.noop,
    moves: 0,
    setMoves: Functions.noop,
    includesBaseElement: false,
    hide: Functions.noop,
    hideAll: Functions.noop,
    setLastHoveredId: Functions.noop,
});
