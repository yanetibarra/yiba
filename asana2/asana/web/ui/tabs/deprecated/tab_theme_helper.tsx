import cx from "asana/web/ui/util/class_names";
import type * as React from "react";
export interface TabThemeHelperProps {
    className?: string;
    isFocused: boolean;
    isSelected: boolean;
    renderTab: (injectedProps: {
        className?: string;
    }) => React.ReactElement<{}>;
    children?: React.ReactNode;
}
export const TabThemeHelper: React.FC<TabThemeHelperProps> = ({ className, isFocused, isSelected, renderTab, children, }) => {
    className = cx({
        "TabThemeHelper--isSelected": isSelected,
        "TabThemeHelper--isFocused": isFocused,
    }, cx("TabThemeHelper", className));
    return renderTab({ className });
};
TabThemeHelper.displayName = "TabThemeHelper";
