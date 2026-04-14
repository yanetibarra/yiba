import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { TextInput } from "asana/web/ui/forms/text_input/text_input";
import { type ValidatedInputProps, ValidatedInput, } from "asana/web/ui/forms/text_input/validated_input";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "ValidatedInput",
    category: "Sol forms - inputs",
}, s => s.install(uiServiceSet), t => {
    function render(props: Partial<ValidatedInputProps>, services: UiServiceSet) {
        return (<ValidatedInput errorMessage="Error message!" helperMessage="Helper message!" renderInput={inputProps => (<TextInput {...inputProps} defaultValue="Hello" services={services}/>)} {...props}/>);
    }
    example("default", () => {
        return render({}, t.services);
    });
    example("with error", () => {
        return render({
            shouldShowErrorMessageBeforeInteraction: true,
        }, t.services);
    });
    example("with a long error message", () => {
        return render({
            errorMessage: "An error message that's so long it doesn't fit onto one line and it has to wrap. " +
                "This could happen with narrow forms, or if the message shows user text.",
            shouldShowErrorMessageBeforeInteraction: true,
        }, t.services);
    });
    example("with a long, unbroken error message", () => {
        return render({
            errorMessage: "The text 'abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyz" +
                "abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyz" +
                "' is not valid.",
            shouldShowErrorMessageBeforeInteraction: true,
        }, t.services);
    });
    example("shouldShowErrorMessageWhenFocused = true", () => {
        return render({
            shouldShowErrorMessageWhenFocused: true,
        }, t.services);
    });
});
