import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type AutogrowTextareaProps, AutogrowTextarea, } from "asana/web/ui/forms/text_input/autogrow_textarea";
import { loremIpsum } from "luna/web/test_data_generator/index";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
examplesSuite({
    name: "AutogrowTextarea",
    category: "Sol forms - inputs",
}, s => s.install(uiServiceSet), t => {
    function render(props: Partial<AutogrowTextareaProps>) {
        return <AutogrowTextarea onChange={Functions.noop} services={t.services} {...props}/>;
    }
    example("short text", () => {
        return render({ value: "Hello" });
    });
    example("disabled", () => {
        return render({ value: "Don't type anything here", disabled: true });
    });
    example("long text", () => {
        return render({ value: loremIpsum({ sentenceCount: 2 }) });
    });
    example("long text, one line", () => {
        return render({ value: loremIpsum({ sentenceCount: 2 }), oneLine: true });
    });
});
