import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { ErrorText } from "asana/web/ui/forms/error_text";
import { TextInput } from "asana/web/ui/forms/text_input/text_input";
import { DangerLink } from "asana/web/ui/link/danger_link";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "ErrorText",
    category: "Sol forms - inputs",
}, s => s.install(uiServiceSet), t => {
    example("default", () => {
        return (<ErrorText>
                    This is an error message that tells you what exactly is wrong. You can make sure
                    that the error message is associated with the form element involved by nesting
                    both the form element and error message in a label
                </ErrorText>);
    });
    example("Example context usage: error text for required input field", () => {
        const inputId = "inputId";
        return (<label htmlFor={inputId}>
                    <TextInput id={inputId} invalid defaultValue="This was incorrect" services={t.services}/>
                    <ErrorText className="ExamplesHelpers-errorMessage">
                        This field is required
                    </ErrorText>
                </label>);
    });
    example("Error text with a link inside", () => {
        return (<ErrorText>
                    Error messages with links should be underlined{" "}
                    <DangerLink services={t.services} href="http://asana.com" alwaysUnderline>
                        like this
                    </DangerLink>{" "}
                    in order to differentiate it from the surrounding text.
                </ErrorText>);
    });
});
