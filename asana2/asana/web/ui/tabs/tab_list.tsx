import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { TabListBase } from "asana/web/ui/tabs/base/tab_list_base";
import type { TabStateState } from "asana/web/ui/tabs/state/tab_state";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface TabListProps {
    className?: string;
    "aria-label"?: string;
    state: TabStateState;
    children: React.ReactElement<{
        className?: string;
    }>[];
}
export const TabList: React.FC<TabListProps> = ({ className, state, children, ...domProps }: TabListProps) => {
    return (<TabListBase {...domProps} as="div" className={withHighlightSol(cx("TabList", className))} state={state}>
            {children.map(tab => React.cloneElement(tab, {
            className: cx("TabList-tab", tab.props.className),
        }))}
        </TabListBase>);
};
TabList.displayName = "TabList";
