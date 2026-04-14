import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { DrawerContentBorder } from "asana/web/ui/drawers/presentation/drawer_content_border";
import { DrawerStepScrollable, type CanScroll, } from "asana/web/ui/drawers/presentation/drawer_step_scrollable";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { cx } from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface DrawerContentProps {
    className?: string;
    services: UiServiceSet;
    children: React.ReactNode;
}
export const DrawerContent: React.FC<DrawerContentProps> = pureComponent(({ services, className, children }) => {
    const [isScrolledToTop, setIsScrolledToTop] = React.useState(true);
    const [isScrolledToBottom, setIsScrolledToBottom] = React.useState(true);
    const handleScrollableChange = React.useCallback((canScroll: CanScroll) => {
        setIsScrolledToTop(!canScroll.up);
        setIsScrolledToBottom(!canScroll.down);
    }, []);
    return (<DrawerContentBorder isTopVisible={isScrolledToTop} isBottomVisible={isScrolledToBottom} className={withHighlightSol(cx("DrawerContent", className), {
            type: "core",
        })}>
                <DrawerStepScrollable services={services} onChange={handleScrollableChange}>
                    {children}
                </DrawerStepScrollable>
            </DrawerContentBorder>);
});
DrawerContent.displayName = "DrawerContent";
