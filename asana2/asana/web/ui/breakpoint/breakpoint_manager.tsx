import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import * as BreakpointContext from "asana/web/ui/breakpoint/internal/breakpoint_context";
import React from "react";
export { BREAKPOINT_MIN_WIDTHS } from "asana/web/ui/breakpoint/internal/breakpoint_context";
export interface BreakpointManagerProps {
    children: React.ReactNode;
    services: UiServiceSet;
}
export const BreakpointManager: React.NamedExoticComponent<BreakpointManagerProps> = React.memo<BreakpointManagerProps>(props => {
    const { children, services } = props;
    const window = services.window.windowObject();
    const [breakpoint, setBreakpoint] = React.useState<BreakpointContext.BreakpointName>(BreakpointContext.breakpointOfWidth(window.innerWidth));
    React.useEffect(() => {
        const listener = services.window.addEventListener("resize", () => {
            setBreakpoint(BreakpointContext.breakpointOfWidth(window.innerWidth));
        });
        return () => {
            listener.release();
        };
    }, [services, window]);
    return (<BreakpointContext.Context.Provider value={breakpoint}>
                {children}
            </BreakpointContext.Context.Provider>);
});
BreakpointManager.displayName = "BreakpointManager";
