import { makeInflexible, VStack } from "asana/web/ui/stack/v_stack";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { cx } from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface DrawerPanelThemeablePresentationProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
    children: React.ReactNode;
}
export const DrawerPanelThemeablePresentation: React.ForwardRefComponent<HTMLDivElement, DrawerPanelThemeablePresentationProps> = pureComponent(React.forwardRef<HTMLDivElement, DrawerPanelThemeablePresentationProps>(({ className, children, ...domProps }, ref) => {
    return (<VStack ref={ref} className={withHighlightSol(cx(makeInflexible(), "DrawerPanelThemeablePresentation", className), { type: "buildingBlock" })} {...domProps}>
                    {children}
                </VStack>);
}));
DrawerPanelThemeablePresentation.displayName = "DrawerPanelThemeablePresentation";
