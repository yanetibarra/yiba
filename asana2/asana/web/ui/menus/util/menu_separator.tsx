import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { cx } from "asana/web/ui/util/class_names";
import React from "react";
export interface MenuSeparatorProps extends React.HTMLAttributes<HTMLHRElement> {
    className?: string;
}
export const MenuSeparator: React.FC<MenuSeparatorProps> = ({ className, ...restProps }) => {
    return (<hr className={withHighlightSol(cx("MenuSeparator", className), { type: "core" })} {...restProps} aria-hidden="true"/>);
};
MenuSeparator.displayName = "MenuSeparator";
