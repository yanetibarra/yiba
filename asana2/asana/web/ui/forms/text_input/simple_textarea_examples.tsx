import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type SimpleTextareaProps, SimpleTextarea, } from "asana/web/ui/forms/text_input/simple_textarea";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
examplesSuite({
    name: "SimpleTextarea",
    category: "Sol forms - inputs",
}, s => s.install(uiServiceSet), t => {
    function render(props: Partial<SimpleTextareaProps>) {
        return <SimpleTextarea onChange={Functions.noop} services={t.services} {...props}/>;
    }
    example("default", () => {
        return render({ value: "Hello" });
    });
    example("dynamic", () => {
        return render({ value: "Hello", dynamic: true });
    });
    example("invalid", () => {
        return render({ value: "Hello", invalid: true });
    });
    example("disabled", () => {
        return render({ value: "Hello", disabled: true });
    });
});
