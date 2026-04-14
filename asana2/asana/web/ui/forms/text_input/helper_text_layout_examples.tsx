import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { ErrorText } from "asana/web/ui/forms/error_text";
import { HelperText } from "asana/web/ui/forms/helper_text";
import { HelperTextLayout } from "asana/web/ui/forms/text_input/helper_text_layout";
import { TextInput } from "asana/web/ui/forms/text_input/text_input";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "HelperTextLayout",
    category: "Sol forms - inputs",
}, s => s.install(uiServiceSet), t => {
    example("basic", () => {
        return (<HelperTextLayout description={<HelperText>Helper message</HelperText>}>
                    <TextInput services={t.services}/>
                </HelperTextLayout>);
    });
    example("with error text", () => {
        return (<HelperTextLayout description={<ErrorText>This field is required</ErrorText>}>
                    <TextInput invalid services={t.services}/>
                </HelperTextLayout>);
    });
    example("with long description", () => {
        return (<HelperTextLayout description={<HelperText>
                            This is a very long helper message that explains in great detail what
                            the user should enter into this field. It wraps to multiple lines to
                            show how the layout handles multiline descriptions.
                        </HelperText>}>
                    <TextInput services={t.services}/>
                </HelperTextLayout>);
    });
    example("with long unbroken description", () => {
        return (<HelperTextLayout description={<HelperText>
                            Aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
                        </HelperText>}>
                    <TextInput services={t.services}/>
                </HelperTextLayout>);
    });
    example("with disabled helper text", () => {
        return (<HelperTextLayout description={<HelperText isDisabled>This field is disabled</HelperText>}>
                    <TextInput disabled services={t.services}/>
                </HelperTextLayout>);
    });
    example("with no description", () => {
        return (<HelperTextLayout description={null}>
                    <TextInput services={t.services}/>
                </HelperTextLayout>);
    });
});
