import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { Legend } from "asana/web/ui/forms/checkable_inputs/legend";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "Legend",
    category: "Sol forms - other",
}, s => s.install(uiServiceSet), t => {
    example("Legend", () => {
        return <Legend>I belong in a fieldset</Legend>;
    });
});
