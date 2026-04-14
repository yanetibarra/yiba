import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { OverflowPillWithTooltip } from "asana/web/ui/pills/overflow_pill_with_tooltip/overflow_pill_with_tooltip";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "OverflowPillWithTooltip",
    category: "Sol pills",
}, s => s.install(uiServiceSet), t => {
    example("OverflowPillWithTooltip", () => {
        return (<OverflowPillWithTooltip overflowLabels={["option 1", "option 2", "option 3"]} services={t.services}/>);
    });
});
