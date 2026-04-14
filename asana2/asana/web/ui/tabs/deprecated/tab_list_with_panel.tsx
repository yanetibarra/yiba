import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { TabBase } from "asana/web/ui/tabs/base/tab_base";
import { TabListBase } from "asana/web/ui/tabs/base/tab_list_base";
import { TabPanelBase } from "asana/web/ui/tabs/base/tab_panel_base";
import { TabThemeHelper } from "asana/web/ui/tabs/deprecated/tab_theme_helper";
import { useTabState } from "asana/web/ui/tabs/state/tab_state";
import { Typography } from "asana/web/ui/typography/typography";
import cx from "asana/web/ui/util/class_names";
import * as UniqueId from "asana/web/ui/util/unique_id";
import React from "react";
export type TabAndPanelConfig = {
    labelWrapper?: (text: React.ReactNode) => React.ReactNode;
    tabLabel: string;
    renderPanelContent: () => React.ReactNode;
    tabOnClick?: () => void;
};
export interface TabListWithPanelProps {
    ariaLabel: string;
    className?: string;
    initiallySelectedTabIndex?: number;
    services: UiServiceSet;
    tabsAndPanels: TabAndPanelConfig[];
}
export const TabListWithPanel: React.FC<TabListWithPanelProps> = ({ tabsAndPanels, initiallySelectedTabIndex = 0, services, className, ariaLabel, }) => {
    const tabIds = React.useRef(tabsAndPanels.map(() => UniqueId.claim()));
    const tabState = useTabState({
        selectedId: tabIds.current[initiallySelectedTabIndex],
        services,
    });
    return (<div className={withHighlightSol(cx("TabListWithPanel", className), { type: "deprecated" })}>
            <TabListBase className="TabListWithPanel-tabList" aria-label={ariaLabel} state={tabState}>
                {tabsAndPanels.map((tabAndPanel, index) => {
            const labelText = (<Typography fontWeight="medium" size="medium">
                            {tabAndPanel.tabLabel}
                        </Typography>);
            return (<TabThemeHelper className="TabListWithPanel-tab" key={tabAndPanel.tabLabel} isFocused={tabState.activeId === tabIds.current[index]} isSelected={tabState.selectedId === tabIds.current[index]} renderTab={injectedProps => (<TabBase className={injectedProps.className} id={tabIds.current[index]} aria-label={tabAndPanel.tabLabel} onClick={tabAndPanel.tabOnClick} state={tabState}>
                                    {tabAndPanel.labelWrapper?.(labelText) ?? labelText}
                                </TabBase>)}/>);
        })}
            </TabListBase>
            {tabsAndPanels.map(tabAndPanel => (<TabPanelBase className="TabListWithPanel-panel" key={tabAndPanel.tabLabel} state={tabState}>
                    {tabAndPanel.renderPanelContent()}
                </TabPanelBase>))}
        </div>);
};
TabListWithPanel.displayName = "TabListWithPanel";
