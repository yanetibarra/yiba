import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { cx } from "asana/web/ui/util/class_names";
import React from "react";
export interface DrawerSeparatorProps extends React.HTMLAttributes<HTMLHRElement> {
    className?: string;
}
export const DrawerSeparator: React.FC<DrawerSeparatorProps> = ({ className, ...domProps }) => {
    return (<hr className={withHighlightSol(cx("DrawerSeparator", className), { type: "core" })} {...domProps} aria-hidden="true"/>);
};
DrawerSeparator.displayName = "DrawerSeparator";
