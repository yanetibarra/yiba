import { Composite as AriaComposite, useComposite } from "ariakit";
import type { CompositeOptions, CompositeProps } from "ariakit";
import type * as React from "react";
export const Composite: React.FC<CompositeProps> = AriaComposite;
Composite.displayName = "Composite";
export { useComposite };
export type { CompositeProps, CompositeOptions };
