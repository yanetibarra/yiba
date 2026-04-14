import { DrawerPanelThemeablePresentation } from "asana/web/ui/drawers/presentation/drawer_panel_themeable_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { cx } from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface DrawerPanelInlinePresentationProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
    children: React.ReactNode;
}
export const DrawerPanelInlinePresentation: React.ForwardRefComponent<HTMLDivElement, DrawerPanelInlinePresentationProps> = pureComponent(React.forwardRef<HTMLDivElement, DrawerPanelInlinePresentationProps>(({ className, children, ...domProps }, ref) => {
    return (<DrawerPanelThemeablePresentation ref={ref} className={withHighlightSol(cx("DrawerPanelInlinePresentation", className), {
            type: "buildingBlock",
        })} {...domProps}>
                    {children}
                </DrawerPanelThemeablePresentation>);
}));
DrawerPanelInlinePresentation.displayName = "DrawerPanelInlinePresentation";
