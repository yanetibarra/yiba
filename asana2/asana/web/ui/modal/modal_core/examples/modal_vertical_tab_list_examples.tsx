import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { ModalVerticalTab } from "asana/web/ui/modal/modal_core/modal_vertical_tab";
import { ModalVerticalTabList } from "asana/web/ui/modal/modal_core/modal_vertical_tab_list";
import { HStack } from "asana/web/ui/stack/h_stack";
import { TabState } from "asana/web/ui/tabs/state/tab_state";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "ModalVerticalTabList",
    category: "Sol modals",
}, s => s.install(uiServiceSet), t => {
    example("default", () => {
        return (<TabState orientation="vertical" services={t.services}>
                    {state => {
                return (<ModalVerticalTabList state={state} aria-label="Settings" services={t.services}>
                                <ModalVerticalTab state={state} label="Profile" services={t.services}/>
                                <ModalVerticalTab state={state} label="Email notifications" services={t.services}/>
                                <ModalVerticalTab state={state} label="Account" services={t.services}/>
                                <ModalVerticalTab state={state} label="Tab names should be short enough to fit in all supported languages but if they don't then I guess they should truncate" services={t.services}/>
                            </ModalVerticalTabList>);
            }}
                </TabState>);
    });
    example("with enough tabs to scroll vertically", () => {
        return (<HStack style={{ maxHeight: "200px" }}>
                    <TabState orientation="vertical" services={t.services}>
                        {state => {
                return (<ModalVerticalTabList state={state} aria-label="Settings" services={t.services}>
                                    {Array.from({ length: 20 }, (_, index) => {
                        return (<ModalVerticalTab key={index} state={state} label={`Tab ${index}`} services={t.services}/>);
                    })}
                                </ModalVerticalTabList>);
            }}
                    </TabState>
                </HStack>);
    });
});
