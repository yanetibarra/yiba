import { useCollectionState } from "ariakit";
import type { CollectionState as AriaCollectionState, CollectionStateProps } from "ariakit";
import { createStateValueComponent } from "asana/web/ui/util/create_state_value_component";
import type * as React from "react";
export const CollectionState: React.FC<CollectionStateProps> = createStateValueComponent(useCollectionState);
CollectionState.displayName = "CollectionState";
export { useCollectionState };
export type { CollectionStateProps, AriaCollectionState as CollectionStateState };
