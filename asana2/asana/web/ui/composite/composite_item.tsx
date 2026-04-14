import { CompositeItem as AriaCompositeItem, useCompositeItem } from "ariakit";
import type { CompositeItemOptions, CompositeItemProps } from "ariakit";
import type * as React from "react";
export const CompositeItem: React.FC<CompositeItemProps> = AriaCompositeItem;
CompositeItem.displayName = "CompositeItem";
export { useCompositeItem };
export type { CompositeItemProps, CompositeItemOptions };
