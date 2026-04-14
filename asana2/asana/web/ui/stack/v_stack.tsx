import { Base } from "asana/web/ui/base/base";
import { createComponent, createHook } from "asana/web/ui/base/system";
import type { Types, TypesAs, TypesHook, TypesOptions } from "asana/web/ui/base/types";
import { type StackAlign, type StackDisplay, type StackGap, type StackJustify, useStack, } from "asana/web/ui/stack/stack";
export { makeSpacer, makeInflexible } from "asana/web/ui/stack/stack";
export type { StackAlign, StackDisplay, StackJustify, StackGap } from "asana/web/ui/stack/stack";
export interface VStackProps<T extends TypesAs = "div"> extends TypesOptions<T> {
    align?: StackAlign;
    display?: StackDisplay;
    gap?: StackGap;
    justify?: StackJustify;
    wrap?: boolean;
}
const useVStack: TypesHook<VStackProps<"div">> = createHook<VStackProps>(({ align, display = "block", gap, justify, wrap, ...props }) => useStack({
    ...props,
    align,
    direction: "column",
    display,
    gap,
    justify,
    wrap,
}));
export const VStack: Types<VStackProps<"div">> = createComponent<VStackProps>(props => (<Base {...useVStack(props)}/>));
VStack.displayName = "VStack";
