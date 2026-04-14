import { CollectionItem as AriaCollectionItem, useCollectionItem } from "ariakit";
import type { CollectionItemOptions, CollectionItemProps } from "ariakit";
import type * as React from "react";
export const CollectionItem: React.FC<CollectionItemProps> = AriaCollectionItem;
CollectionItem.displayName = "CollectionItem";
export { useCollectionItem };
export type { CollectionItemProps, CollectionItemOptions };
