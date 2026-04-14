import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type DynamicTextInputProps, DynamicTextInput, } from "asana/web/ui/forms/text_input/dynamic_text_input";
import cx from "asana/web/ui/util/class_names";
import { capitalize } from "asana/web/util/string_helpers";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
interface DynamicTextInputExampleProps extends Partial<DynamicTextInputProps> {
    services: UiServiceSet;
    backgroundColor: "weak" | "medium" | "strong";
}
function DynamicTextInputExample({ services, backgroundColor, ...props }: DynamicTextInputExampleProps) {
    return (<div className={cx("DynamicTextInputExamples", `DynamicTextInputExamples--background${capitalize(backgroundColor)}`)}>
            <DynamicTextInput defaultValue="Hello!" services={services} {...props}/>
        </div>);
}
examplesSuite({
    name: "DynamicTextInput",
    category: "Sol forms - inputs",
}, s => s.install(uiServiceSet), t => {
    const examples = (background: "weak" | "medium" | "strong") => {
        example("small", () => {
            return (<DynamicTextInputExample inputSize="small" services={t.services} backgroundColor={background}/>);
        });
        example("medium", () => {
            return (<DynamicTextInputExample inputSize="medium" services={t.services} backgroundColor={background}/>);
        });
        example("disabled", () => {
            return (<DynamicTextInputExample disabled services={t.services} backgroundColor={background}/>);
        });
        example("invalid", () => {
            return (<DynamicTextInputExample invalid services={t.services} backgroundColor={background}/>);
        });
    };
    suite("DynamicTextInput, background-weak", () => examples("weak"));
    suite("DynamicTextInput, background-medium", () => examples("medium"));
    suite("DynamicTextInput, background-strong", () => examples("strong"));
});
