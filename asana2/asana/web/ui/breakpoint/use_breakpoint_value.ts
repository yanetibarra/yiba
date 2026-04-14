import * as BreakpointContext from "asana/web/ui/breakpoint/internal/breakpoint_context";
import type * as React from "react";
export function useBreakpointValue<T>(values: BreakpointContext.BreakpointValues<T>): T {
    const breakpoint = BreakpointContext.useBreakpointContext();
    return values[breakpoint];
}
export type Props<T> = {
    values: BreakpointContext.BreakpointValues<T>;
    render: (value: T) => React.ReactElement;
};
export function UseBreakpointValue<T>({ values, render }: Props<T>): React.ReactElement {
    const breakpointValue = useBreakpointValue(values);
    return render(breakpointValue);
}
(UseBreakpointValue as any).displayName = "UseBreakpointValue";
