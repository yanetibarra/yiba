import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useDrawerBase, type DrawerBaseOptions } from "asana/web/ui/drawers/base/drawer_base";
import type { DrawerMaxWidth, DrawerResponsiveMinWidth, DrawerWidthPercent, } from "asana/web/ui/drawers/constants/drawer_constants";
import { DrawerPanelInlinePresentation } from "asana/web/ui/drawers/presentation/drawer_panel_inline_presentation";
import { useDrawerUiContext } from "asana/web/ui/drawers/presentation/drawer_ui_context";
import { useDrawerStateContext } from "asana/web/ui/drawers/state/drawer_state_context";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface PushDrawerPanelProps extends React.HTMLAttributes<HTMLDivElement> {
    widthPercent: DrawerWidthPercent;
    minWidth?: DrawerResponsiveMinWidth;
    maxWidth?: DrawerMaxWidth;
    ignoreClickOutside?: DrawerBaseOptions<"div">["ignoreClickOutside"];
    services: UiServiceSet;
    children: React.ReactNode;
    className?: string;
}
export const PushDrawerPanel: React.ForwardRefComponent<HTMLDivElement, PushDrawerPanelProps> = pureComponent(React.forwardRef<HTMLDivElement, PushDrawerPanelProps>(({ widthPercent, minWidth, maxWidth, services, children, ignoreClickOutside, className, ...domProps }, ref) => {
    const drawerState = useDrawerStateContext();
    const maybeUiContext = useDrawerUiContext();
    React.useEffect(() => {
        maybeUiContext?.setValue({ widthPercent, minWidth, maxWidth, type: "push" });
    }, [maybeUiContext, widthPercent, minWidth, maxWidth]);
    const drawerBase = useDrawerBase({
        ...domProps,
        ref,
        services,
        state: drawerState,
        ignoreClickOutside,
    });
    return (<DrawerPanelInlinePresentation {...drawerBase} className={withHighlightSol(className, { type: "core" })}>
                        {children}
                    </DrawerPanelInlinePresentation>);
}));
PushDrawerPanel.displayName = "PushDrawerPanel";
