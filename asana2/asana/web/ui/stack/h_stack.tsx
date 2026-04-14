import { Base } from "asana/web/ui/base/base";
import { createComponent, createHook } from "asana/web/ui/base/system";
import type { Types, TypesAs, TypesHook, TypesOptions } from "asana/web/ui/base/types";
import { type StackAlign, type StackDisplay, type StackGap, type StackJustify, useStack, } from "asana/web/ui/stack/stack";
export { makeSpacer, makeInflexible } from "asana/web/ui/stack/stack";
export type { StackAlign, StackDisplay, StackJustify, StackGap } from "asana/web/ui/stack/stack";
export interface HStackProps<T extends TypesAs = "div"> extends TypesOptions<T> {
    align?: StackAlign;
    display?: StackDisplay;
    gap?: StackGap;
    justify?: StackJustify;
    wrap?: boolean;
}
const useHStack: TypesHook<HStackProps<"div">> = createHook<HStackProps>(({ align, display = "block", gap, justify, wrap, ...props }) => useStack({
    ...props,
    align,
    direction: "row",
    display,
    gap,
    justify,
    wrap,
}));
export const HStack: Types<HStackProps<"div">> = createComponent<HStackProps>(props => (<Base {...useHStack(props)}/>));
HStack.displayName = "HStack";
