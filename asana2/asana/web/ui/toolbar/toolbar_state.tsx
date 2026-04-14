import { type CompositeStateState, useCompositeState, } from "asana/web/ui/composite/composite_state";
import { createStateValueComponent } from "asana/web/ui/util/create_state_value_component";
import type * as React from "react";
type ToolbarOrientation = "horizontal" | "vertical";
export type ToolbarStateProps = {
    orientation?: ToolbarOrientation;
    children?: (state: ToolbarStateState) => React.ReactNode;
};
export type ToolbarStateState = Omit<CompositeStateState, "orientation"> & {
    orientation: ToolbarOrientation;
};
export function useToolbarState({ orientation = "horizontal", }: ToolbarStateProps = {}): ToolbarStateState {
    return useCompositeState({
        focusLoop: true,
        orientation,
    }) as ToolbarStateState satisfies CompositeStateState;
}
export const ToolbarState: React.FC<ToolbarStateProps> = createStateValueComponent(useToolbarState);
ToolbarState.displayName = "ToolbarState";
