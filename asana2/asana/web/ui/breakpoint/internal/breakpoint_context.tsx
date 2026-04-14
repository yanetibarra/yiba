import React from "react";
export const BREAKPOINT_MIN_WIDTHS = {
    mobile: 320,
    tablet: 576,
    desktop: 920,
};
export type BreakpointName = keyof typeof BREAKPOINT_MIN_WIDTHS;
export type BreakpointValues<T> = {
    mobile: T;
    tablet: T;
    desktop: T;
};
export function breakpointOfWidth(width: number): "mobile" | "tablet" | "desktop" {
    let breakpoint: BreakpointName;
    if (width < BREAKPOINT_MIN_WIDTHS.tablet) {
        breakpoint = "mobile";
    }
    else if (width < BREAKPOINT_MIN_WIDTHS.desktop) {
        breakpoint = "tablet";
    }
    else {
        breakpoint = "desktop";
    }
    return breakpoint;
}
export const Context: React.Context<"mobile" | "tablet" | "desktop"> = React.createContext<BreakpointName>("desktop");
export const useBreakpointContext = (): "mobile" | "tablet" | "desktop" => React.useContext(Context);
