import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useBreakpointValue } from "asana/web/ui/breakpoint/use_breakpoint_value";
import { drawerOpenDuration, drawerCloseDuration, defaultDrawerWidth, type DrawerWidthPxToken, type DrawerWidthPercent, type DrawerMaxWidth, type DrawerResponsiveMinWidth, } from "asana/web/ui/drawers/constants/drawer_constants";
import { type DrawerUiPanelConfig, useDrawerUiContext, } from "asana/web/ui/drawers/presentation/drawer_ui_context";
import { DrawerWidthToPx, calculatePushDrawerWidthCss, } from "asana/web/ui/drawers/presentation/drawer_width";
import { VStack, makeSpacer } from "asana/web/ui/stack/v_stack";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
import { CSSTransition } from "react-transition-group";
export interface SlidingDrawerLayoutProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
    isDrawerOpen: boolean;
    shouldPushContent?: boolean;
    renderMain: () => React.ReactNode;
    renderDrawer: () => React.ReactElement;
    services: UiServiceSet;
    drawerWidthPx?: DrawerWidthPxToken;
    drawerWidthPercent?: DrawerWidthPercent;
    drawerWidthMaxPx?: DrawerMaxWidth;
    drawerWidthMinPx?: DrawerResponsiveMinWidth;
}
export const SlidingDrawerLayout: React.ForwardRefComponent<HTMLDivElement, SlidingDrawerLayoutProps> = pureComponent(React.forwardRef<HTMLDivElement, SlidingDrawerLayoutProps>(({ className, isDrawerOpen, renderMain, renderDrawer, shouldPushContent: shouldPushContentProp, drawerWidthPx, drawerWidthPercent, drawerWidthMaxPx, drawerWidthMinPx, services: _services, ...domProps }, ref) => {
    const screenSize = useBreakpointValue({
        mobile: "mobile",
        tablet: "tablet",
        desktop: "desktop",
    });
    const uiContext = useDrawerUiContext();
    const isPushDrawer = shouldPushContentProp ?? uiContext?.type === "push";
    const [isDrawerSettled, setIsDrawerSettled] = React.useState(isDrawerOpen);
    const [drawerRightCss, setDrawerRightCss] = React.useState("0");
    const overlayConfig: {
        type: "overlay";
        widthPx: DrawerWidthPxToken;
    } | null = React.useMemo(() => {
        if (drawerWidthPx !== undefined) {
            return {
                type: "overlay",
                widthPx: drawerWidthPx,
            } as const;
        }
        if (uiContext?.type === "overlay") {
            return uiContext;
        }
        return {
            type: "overlay",
            widthPx: defaultDrawerWidth,
        };
    }, [drawerWidthPx, uiContext]);
    const pushConfig: Extract<DrawerUiPanelConfig, {
        type: "push";
    }> | null = React.useMemo(() => {
        if (drawerWidthPercent !== undefined) {
            return {
                type: "push",
                widthPercent: drawerWidthPercent,
                maxWidth: drawerWidthMaxPx,
                minWidth: drawerWidthMinPx,
            };
        }
        if (uiContext?.type === "push") {
            return uiContext;
        }
        return {
            type: "push",
            widthPercent: 50,
        };
    }, [drawerWidthPercent, drawerWidthMaxPx, drawerWidthMinPx, uiContext]);
    const minWidthPx = React.useMemo(() => {
        if (!pushConfig || !pushConfig.minWidth || screenSize === "mobile") {
            return undefined;
        }
        if (screenSize === "tablet") {
            return pushConfig.minWidth.tablet;
        }
        else {
            return pushConfig.minWidth.desktop;
        }
    }, [pushConfig, screenSize]);
    const drawerWidthCss = React.useMemo((): string => {
        if (screenSize === "mobile") {
            return "100%";
        }
        if (isPushDrawer) {
            return calculatePushDrawerWidthCss(pushConfig.widthPercent, minWidthPx, pushConfig.maxWidth);
        }
        return `${DrawerWidthToPx[overlayConfig.widthPx]}px`;
    }, [screenSize, pushConfig, overlayConfig, isPushDrawer, minWidthPx]);
    const mainContentWidthCss = isDrawerSettled && isPushDrawer && screenSize !== "mobile"
        ? `calc(100% - ${drawerWidthCss})`
        : undefined;
    const drawerOffScreenPositionCss = `calc(-1 * ${drawerWidthCss})`;
    return (<VStack className={withHighlightSol(cx(makeSpacer("SlidingDrawerLayout"), className), {
            type: "buildingBlock",
        })} ref={ref} {...domProps}>
                    <VStack className={makeSpacer("SlidingDrawerLayout-mainContent")} {...(mainContentWidthCss && {
        style: { width: mainContentWidthCss },
    })}>
                        {renderMain()}
                    </VStack>
                    <CSSTransition in={isDrawerOpen} timeout={{ enter: drawerOpenDuration, exit: drawerCloseDuration }} classNames={{
            enter: "SlidingDrawerLayout-drawerPositioner--enter",
            enterActive: "SlidingDrawerLayout-drawerPositioner--enterActive",
            exit: "SlidingDrawerLayout-drawerPositioner--exit",
            exitActive: "SlidingDrawerLayout-drawerPositioner--exitActive",
        }} onEnter={() => {
            setDrawerRightCss(drawerOffScreenPositionCss);
        }} onEntering={() => {
            setDrawerRightCss("0");
        }} onEntered={() => {
            setIsDrawerSettled(true);
        }} onExit={() => {
            setIsDrawerSettled(false);
            setDrawerRightCss("0");
        }} onExiting={() => {
            setDrawerRightCss(drawerOffScreenPositionCss);
        }} mountOnEnter unmountOnExit>
                        <VStack className="SlidingDrawerLayout-drawerPositioner" data-testid="sliding-drawer-layout-drawer-positioner" style={{
            right: drawerRightCss,
            width: drawerWidthCss,
        }}>
                            {renderDrawer()}
                        </VStack>
                    </CSSTransition>
                </VStack>);
}));
SlidingDrawerLayout.displayName = "SlidingDrawerLayout";
