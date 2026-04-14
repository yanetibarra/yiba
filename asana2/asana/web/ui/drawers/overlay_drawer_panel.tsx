import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useDrawerBase } from "asana/web/ui/drawers/base/drawer_base";
import type { DrawerWidthPxToken } from "asana/web/ui/drawers/constants/drawer_constants";
import { DrawerPanelOverlayPresentation } from "asana/web/ui/drawers/presentation/drawer_panel_overlay_presentation";
import { useDrawerUiContext } from "asana/web/ui/drawers/presentation/drawer_ui_context";
import { useDrawerStateContext } from "asana/web/ui/drawers/state/drawer_state_context";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface OverlayDrawerPanelProps extends React.HTMLAttributes<HTMLDivElement> {
    width: DrawerWidthPxToken;
    services: UiServiceSet;
    children: React.ReactNode;
    className?: string;
}
export const OverlayDrawerPanel: React.ForwardRefComponent<HTMLDivElement, OverlayDrawerPanelProps> = pureComponent(React.forwardRef<HTMLDivElement, OverlayDrawerPanelProps>(({ width, services, children, className, ...domProps }, ref) => {
    const drawerState = useDrawerStateContext();
    const maybeUiContext = useDrawerUiContext();
    React.useEffect(() => {
        maybeUiContext?.setValue({ widthPx: width, type: "overlay" });
    }, [maybeUiContext, width]);
    const drawerBase = useDrawerBase({
        ...domProps,
        ref,
        services,
        state: drawerState,
    });
    return (<DrawerPanelOverlayPresentation {...drawerBase} width={width} className={withHighlightSol(className, { type: "core" })}>
                    {children}
                </DrawerPanelOverlayPresentation>);
}));
OverlayDrawerPanel.displayName = "OverlayDrawerPanel";
