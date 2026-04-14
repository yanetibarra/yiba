import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useCompositeState, type CompositeStateState, } from "asana/web/ui/composite/composite_state";
import * as Functions from "luna/web/tsutil/functions";
export type ListboxStateSelectionType = "single" | "multi";
export type ListboxState = CompositeStateState & {
    onHide: () => void;
    selectionType: ListboxStateSelectionType;
};
export interface ListboxStateArgs {
    services: UiServiceSet;
    onHide: () => void;
    selectionType: ListboxStateSelectionType;
    focusOnMount: boolean;
}
export const useListboxState = ({ focusOnMount, selectionType, onHide, }: ListboxStateArgs): ListboxState => {
    const state = useCompositeState({
        defaultActiveId: focusOnMount ? undefined : null,
    });
    return {
        ...state,
        selectionType,
        onHide,
    };
};
export const defaultListboxState = (selectionType: ListboxStateSelectionType): ListboxState => ({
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
    onHide: Functions.noop,
    selectionType: selectionType ?? "single",
});
