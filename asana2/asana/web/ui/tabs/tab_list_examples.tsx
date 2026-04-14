import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { TabState } from "asana/web/ui/tabs/state/tab_state";
import { Tab } from "asana/web/ui/tabs/tab";
import { TabList } from "asana/web/ui/tabs/tab_list";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "TabList",
    category: "Sol tabs",
}, s => s.install(uiServiceSet), t => {
    example("default", () => {
        return (<TabState services={t.services}>
                    {state => {
                return (<TabList state={state} aria-label="Settings">
                                <Tab state={state} label="Profile"/>
                                <Tab state={state} label="Notifications"/>
                                <Tab state={state} label="Account"/>
                            </TabList>);
            }}
                </TabState>);
    });
});
