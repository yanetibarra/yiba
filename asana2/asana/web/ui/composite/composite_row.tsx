import { CompositeRow as AriaCompositeRow, useCompositeRow } from "ariakit";
import type { CompositeRowOptions, CompositeRowProps } from "ariakit";
import type * as React from "react";
export const CompositeRow: React.FC<CompositeRowProps> = AriaCompositeRow;
CompositeRow.displayName = "CompositeRow";
export { useCompositeRow };
export type { CompositeRowProps, CompositeRowOptions };
