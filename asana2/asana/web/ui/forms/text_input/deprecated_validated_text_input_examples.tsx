import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { DeprecatedValidatedTextInput } from "asana/web/ui/forms/text_input/deprecated_validated_text_input";
import { TextInput } from "asana/web/ui/forms/text_input/text_input";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "DeprecatedValidatedTextInput",
    category: "Sol forms - other",
}, s => s.install(uiServiceSet), t => {
    function render(attr: {
        errorMessage?: string;
        helperMessage?: string;
        userHasInteracted?: boolean;
    } = {}, services: UiServiceSet) {
        return (<DeprecatedValidatedTextInput errorMessage={attr.errorMessage} helperMessage={attr.helperMessage} input={<TextInput services={services}/>} ref={node => {
                if (node !== null && attr.userHasInteracted) {
                    node.setState({ userHasInteracted: true });
                }
            }}/>);
    }
    example("with error, user hasn't interacted", () => {
        return render({
            errorMessage: "Error message isn't visible until interaction.",
            userHasInteracted: false,
        }, t.services);
    });
    example("with error, user has interacted", () => {
        return render({
            errorMessage: "This field is required.",
            userHasInteracted: true,
        }, t.services);
    });
    example("with a long error message", () => {
        return render({
            errorMessage: "An error message that's so long it doesn't fit onto one line and it has to wrap. " +
                "This could happen with narrow forms, or if the message shows user text.",
            userHasInteracted: true,
        }, t.services);
    });
    example("with a long, unbroken error message", () => {
        return render({
            errorMessage: "The text 'abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyz" +
                "abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyz" +
                "' is not valid.",
            userHasInteracted: true,
        }, t.services);
    });
    example("renders helper message when userHasNotInteracted and has errorMessage", () => {
        return render({
            errorMessage: "This field is required.",
            helperMessage: "Helper message: this field is required.",
            userHasInteracted: false,
        }, t.services);
    });
    example("renders error message instead of helperMessage when interacted", () => {
        return render({
            errorMessage: "This field is required.",
            helperMessage: "Helper message: this field is required.",
            userHasInteracted: true,
        }, t.services);
    });
});
