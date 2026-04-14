import { makeSpacer } from "asana/web/ui/stack/stack";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { cx } from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface DrawerContentBorderProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
    isTopVisible?: boolean;
    isBottomVisible?: boolean;
    children: React.ReactNode;
}
export const DrawerContentBorder: React.ForwardRefComponent<HTMLDivElement, DrawerContentBorderProps> = pureComponent(React.forwardRef<HTMLDivElement, DrawerContentBorderProps>(({ className, isTopVisible, isBottomVisible, children, ...domProps }, ref) => {
    return (<div ref={ref} className={withHighlightSol(cx(makeSpacer("DrawerContentBorder"), isTopVisible && "DrawerContentBorder--top", isBottomVisible && "DrawerContentBorder--bottom", className), { type: "buildingBlock" })} {...domProps}>
                    {children}
                </div>);
}));
DrawerContentBorder.displayName = "DrawerContentBorder";
