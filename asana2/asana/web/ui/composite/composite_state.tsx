import { useCompositeState } from "ariakit";
import type { CompositeState as AriaCompositeState, CompositeStateProps } from "ariakit";
import { createStateValueComponent } from "asana/web/ui/util/create_state_value_component";
import type * as React from "react";
export const CompositeState: React.FC<CompositeStateProps> = createStateValueComponent(useCompositeState);
CompositeState.displayName = "CompositeState";
export { useCompositeState };
export type { CompositeStateProps, AriaCompositeState as CompositeStateState };
