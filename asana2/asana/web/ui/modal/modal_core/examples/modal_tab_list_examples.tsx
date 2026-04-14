import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { ModalScrollableTabListPresentation } from "asana/web/ui/modal/modal_core/modal_scrollable_tab_list_presentation";
import { ModalTabList } from "asana/web/ui/modal/modal_core/modal_tab_list";
import { TabListBase } from "asana/web/ui/tabs/base/tab_list_base";
import { TabState } from "asana/web/ui/tabs/state/tab_state";
import { Tab } from "asana/web/ui/tabs/tab";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "ModalTabList",
    category: "Sol modals",
}, s => s.install(uiServiceSet), t => {
    example("default", () => {
        return (<TabState services={t.services}>
                    {state => {
                return (<ModalTabList state={state} size="medium" aria-label="Settings">
                                <Tab state={state} label="Profile"/>
                                <Tab state={state} label="Notifications"/>
                                <Tab state={state} label="Account"/>
                            </ModalTabList>);
            }}
                </TabState>);
    });
    example("scrollable tablist", () => {
        return (<div style={{ width: 360 }}>
                    <TabState services={t.services}>
                        {state => {
                return (<TabListBase as={ModalScrollableTabListPresentation} services={t.services} state={state} size="medium" aria-label="Settings">
                                    <Tab state={state} label="Profile"/>
                                    <Tab state={state} label="Notifications"/>
                                    <Tab state={state} label="Email forwarding"/>
                                    <Tab state={state} label="Account"/>
                                    <Tab state={state} label="Security"/>
                                </TabListBase>);
            }}
                    </TabState>
                </div>);
    });
});
