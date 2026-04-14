import { FloatingCard } from "asana/web/ui/card/floating_card";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface FloatingToolbarProps {
    className?: string;
    children: React.ReactNode;
}
export const FloatingToolbar: React.FC<FloatingToolbarProps> = ({ className, children }) => {
    return (<FloatingCard className={withHighlightSol(cx("FloatingToolbar", className))}>
            {React.Children.map(children, child => {
            if (child !== null) {
                return <div className="FloatingToolbar-item">{child}</div>;
            }
            return null;
        })}
        </FloatingCard>);
};
FloatingToolbar.displayName = "FloatingToolbar";
