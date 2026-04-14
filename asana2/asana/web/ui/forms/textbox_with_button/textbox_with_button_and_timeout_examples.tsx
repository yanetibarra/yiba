import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { TextboxWithButtonAndTimeout } from "asana/web/ui/forms/textbox_with_button/textbox_with_button_and_timeout";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
examplesSuite({
    name: "TextboxWithButtonAndTimeout",
    category: "Sol forms - inputs",
    withoutMaxWidth: false,
}, s => s.install(uiServiceSet), t => {
    example("standard", () => {
        return (<TextboxWithButtonAndTimeout alternateChildren="Temporary state" displayElement="Arbitrary textbox content here" onButtonClick={Functions.noop} services={t.services}>
                    Click me
                </TextboxWithButtonAndTimeout>);
    });
});
