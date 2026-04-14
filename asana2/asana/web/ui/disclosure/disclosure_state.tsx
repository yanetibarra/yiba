import { useDisclosureState } from "ariakit";
import type { DisclosureState as AriaDisclosureState, DisclosureStateProps } from "ariakit";
import { createStateValueComponent } from "asana/web/ui/util/create_state_value_component";
import type * as React from "react";
export const DisclosureState: React.FC<DisclosureStateProps> = createStateValueComponent(useDisclosureState);
DisclosureState.displayName = "DisclosureState";
export { useDisclosureState };
export type { DisclosureStateProps, AriaDisclosureState as DisclosureStateState };
