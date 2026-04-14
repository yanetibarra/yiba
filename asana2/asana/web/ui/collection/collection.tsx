import { Collection as AriaCollection, useCollection } from "ariakit";
import type { CollectionOptions, CollectionProps } from "ariakit";
import type * as React from "react";
export const Collection: React.FC<CollectionProps> = AriaCollection;
Collection.displayName = "Collection";
export { useCollection };
export type { CollectionProps, CollectionOptions };
