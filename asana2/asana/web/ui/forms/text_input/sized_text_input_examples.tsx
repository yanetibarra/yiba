import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { SizedTextInput } from "asana/web/ui/forms/text_input/sized_text_input";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "SizedTextInput",
    category: "Sol forms - inputs",
}, s => s.install(uiServiceSet), t => {
    example("small size", () => {
        return <SizedTextInput services={t.services} inputSize="small"/>;
    });
    example("medium size", () => {
        return <SizedTextInput services={t.services} inputSize="medium"/>;
    });
});
