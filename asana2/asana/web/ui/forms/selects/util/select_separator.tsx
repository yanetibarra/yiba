import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { cx } from "asana/web/ui/util/class_names";
import React from "react";
export interface SelectSeparatorProps extends React.HTMLAttributes<HTMLHRElement> {
    className?: string;
}
export const SelectSeparator: React.FC<SelectSeparatorProps> = ({ className, ...restProps }) => {
    return (<hr className={withHighlightSol(cx("SelectSeparator", className), { type: "core" })} {...restProps} aria-hidden="true"/>);
};
SelectSeparator.displayName = "SelectSeparator";
