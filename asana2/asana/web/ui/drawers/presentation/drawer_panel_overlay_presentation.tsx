import type { DrawerWidthPxToken } from "asana/web/ui/drawers/constants/drawer_constants";
import { DrawerPanelThemeablePresentation } from "asana/web/ui/drawers/presentation/drawer_panel_themeable_presentation";
import { useDrawerWidthClassName } from "asana/web/ui/drawers/presentation/drawer_width";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { cx } from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface DrawerPanelOverlayPresentationProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
    width?: DrawerWidthPxToken;
    children: React.ReactNode;
}
export const DrawerPanelOverlayPresentation: React.ForwardRefComponent<HTMLDivElement, DrawerPanelOverlayPresentationProps> = pureComponent(React.forwardRef<HTMLDivElement, DrawerPanelOverlayPresentationProps>(({ className, children, width, ...domProps }, ref) => {
    const widthClassName = useDrawerWidthClassName("DrawerPanelOverlayPresentation", width);
    return (<DrawerPanelThemeablePresentation ref={ref} className={withHighlightSol(cx("DrawerPanelOverlayPresentation", widthClassName, className), {
            type: "buildingBlock",
        })} {...domProps}>
                    {children}
                </DrawerPanelThemeablePresentation>);
}));
DrawerPanelOverlayPresentation.displayName = "DrawerPanelOverlayPresentation";
