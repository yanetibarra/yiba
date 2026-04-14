import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { TooltipBase } from "asana/web/ui/tooltip/tooltip_base";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "TooltipBase",
    category: "Sol tooltips",
}, s => s.install(uiServiceSet), t => {
    example("div tooltip", () => {
        return <TooltipBase>I'm a div tooltip!</TooltipBase>;
    });
    example("span tooltip", () => {
        return <TooltipBase as="span">I'm a span tooltip!</TooltipBase>;
    });
});
