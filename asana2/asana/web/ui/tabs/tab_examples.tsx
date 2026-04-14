import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type TabStateProps, TabState } from "asana/web/ui/tabs/state/tab_state";
import { type TabProps, Tab } from "asana/web/ui/tabs/tab";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "Tab",
    category: "Sol tabs",
}, s => s.install(uiServiceSet), t => {
    function render(props?: Partial<TabProps>, stateProps?: Partial<TabStateProps>) {
        return (<TabState services={t.services} {...stateProps}>
                    {state => <Tab label="Notifications" state={state} {...props}/>}
                </TabState>);
    }
    example("default", () => {
        return render({ id: "selected_id" }, { selectedId: null });
    });
    example("selected", () => {
        return render({ id: "selected_id" }, { selectedId: "selected_id" });
    });
});
