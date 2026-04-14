import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { Strikethrough } from "asana/web/ui/typography/strikethrough";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "Strikethrough",
    category: "Sol typography",
}, s => s.install(uiServiceSet), t => {
    example("Using strikethrough", () => {
        return <Strikethrough services={t.services}>Lorem ipsum</Strikethrough>;
    });
});
