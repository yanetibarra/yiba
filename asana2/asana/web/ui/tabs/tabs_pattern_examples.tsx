import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { PrimaryButton } from "asana/web/ui/buttons/primary_button";
import { BinocularsEnhancedIcon } from "asana/web/ui/icons/enhanced_icons/binoculars_enhanced_icon";
import { HStack } from "asana/web/ui/stack/h_stack";
import { VStack } from "asana/web/ui/stack/v_stack";
import { TabBase } from "asana/web/ui/tabs/base/tab_base";
import { TabListBase } from "asana/web/ui/tabs/base/tab_list_base";
import { TabPanelBase } from "asana/web/ui/tabs/base/tab_panel_base";
import { type TabStateProps, useTabState } from "asana/web/ui/tabs/state/tab_state";
import { Tab } from "asana/web/ui/tabs/tab";
import { Typography } from "asana/web/ui/typography/typography";
import cx from "asana/web/ui/util/class_names";
import { useUniqueId } from "asana/web/ui/util/unique_id";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "TabsPattern",
    category: "Sol tabs",
}, s => s.install(uiServiceSet), t => {
    example("custom horizontal tabbed UI", () => {
        return (<HorizontalExample stateProps={{ services: t.services }} services={t.services}/>);
    });
    example("custom vertical tabbed UI", () => {
        return (<VerticalExample stateProps={{ services: t.services, orientation: "vertical" }} services={t.services}/>);
    });
});
type Props = {
    stateProps: TabStateProps;
    services: UiServiceSet;
};
const HorizontalExample: React.FC<Props> = ({ stateProps, services }) => {
    const tabIds = [useUniqueId(), useUniqueId(), useUniqueId()];
    const state = useTabState(stateProps);
    return (<VStack gap="spacing-24">
            <TabListBase as={HStack} gap="spacing-12" state={state}>
                
                <Tab id={tabIds[0]} state={state}>
                    Profile
                </Tab>
                <Tab id={tabIds[1]} state={state}>
                    Notifications
                </Tab>
                <Tab id={tabIds[2]} state={state}>
                    Account
                </Tab>
            </TabListBase>
            <TabPanelBase as={TabPanelCustomPresentation} services={services} state={state}>
                This is the profile tab. Here you can view and edit your profile information.
            </TabPanelBase>
            <TabPanelBase as={TabPanelCustomPresentation} services={services} state={state}>
                This is the notifications tab. Here you can view and manage your notifications.
            </TabPanelBase>
            <TabPanelBase as={TabPanelCustomPresentation} services={services} state={state}>
                This is the account tab. Here you can view and manage your account information.
            </TabPanelBase>
        </VStack>);
};
const VerticalExample: React.FC<Props> = ({ stateProps, services }) => {
    const tabIds = [useUniqueId(), useUniqueId(), useUniqueId()];
    const state = useTabState(stateProps);
    return (<HStack gap="spacing-16">
            <TabListBase as={VStack} gap="spacing-12" state={state}>
                <TabBase id={tabIds[0]} as={TabCustomPresentation} isSelected={tabIds[0] === state.selectedId} state={state}>
                    Profile
                </TabBase>
                <TabBase id={tabIds[1]} as={TabCustomPresentation} isSelected={tabIds[1] === state.selectedId} state={state}>
                    Notifications
                </TabBase>
                <TabBase id={tabIds[2]} as={TabCustomPresentation} isSelected={tabIds[2] === state.selectedId} state={state}>
                    Account
                </TabBase>
            </TabListBase>
            <TabPanelBase as={TabPanelCustomPresentation} services={services} state={state}>
                This is the profile tab. Here you can view and edit your profile information.
            </TabPanelBase>
            <TabPanelBase as={TabPanelCustomPresentation} services={services} state={state}>
                This is the notifications tab. Here you can view and manage your notifications.
            </TabPanelBase>
            <TabPanelBase as={TabPanelCustomPresentation} services={services} state={state}>
                This is the account tab. Here you can view and manage your account information.
            </TabPanelBase>
        </HStack>);
};
const TabCustomPresentation: React.FC<React.HTMLAttributes<HTMLDivElement> & {
    isSelected: boolean;
}> = ({ children, isSelected, ...domProps }) => {
    return (<div {...domProps} className={cx("TabsPatternExamples-tabPresentation", isSelected && "TabsPatternExamples-tabPresentation--selected")}>
            <Typography color={isSelected ? "selected" : "default"} fontWeight="medium">
                {children}
            </Typography>
        </div>);
};
const TabPanelCustomPresentation: React.FC<React.HTMLAttributes<HTMLDivElement> & {
    services: UiServiceSet;
}> = ({ children, services, ...domProps }) => {
    return (<VStack align="center" gap="spacing-24" className="TabsPatternExamples-panelPresentation" {...domProps}>
            <Typography size="medium">{children}</Typography>
            <BinocularsEnhancedIcon services={services} size="large" color="blue"/>
            <Typography size="medium">
                🚨 Note: this UI lacks polish and is for code demonstration purposes only!
            </Typography>
            <PrimaryButton services={services}>Woot woot</PrimaryButton>
        </VStack>);
};
