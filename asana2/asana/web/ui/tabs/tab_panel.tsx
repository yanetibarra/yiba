import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { TabPanelBase } from "asana/web/ui/tabs/base/tab_panel_base";
import type { TabStateState } from "asana/web/ui/tabs/state/tab_state";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface TabPanelState extends TabStateState {
}
export interface TabPanelProps {
    className?: string;
    state: TabPanelState;
    children?: React.ReactNode;
}
export const TabPanel: React.FC<TabPanelProps> = ({ className, state, children }) => {
    return (<TabPanelBase as="div" className={withHighlightSol(cx("TabPanel", className))} state={state}>
            {children}
        </TabPanelBase>);
};
TabPanel.displayName = "TabPanel";
