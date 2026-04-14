import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { HStack } from "asana/web/ui/stack/h_stack";
import { ToastGroupItem } from "asana/web/ui/toast/toast_group/toast_group_item";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "ToastGroupItem",
    category: "Sol toasts",
}, s => s.install(uiServiceSet), t => {
    example("default", () => {
        return (<div style={{ listStyle: "none" }}>
                    <ToastGroupItem itemText="An important rule" tooltipContent="An important rule" services={t.services}/>
                </div>);
    });
    example("group item with complex tooltip", () => {
        return (<div style={{ listStyle: "none" }}>
                    <ToastGroupItem itemText="This is a long toast message item title that will overflow" tooltipContent={<HStack gap="spacing-8">
                                <div>
                                    <div>First line of the tooltip</div>
                                    <div>Second line of the tooltip</div>
                                </div>
                            </HStack>} services={t.services}/>
                </div>);
    });
});
