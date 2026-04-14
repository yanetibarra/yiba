import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { LabelPlacement, FormRowLayout } from "asana/web/ui/forms/form_row_layout";
import { HelperText } from "asana/web/ui/forms/helper_text";
import { Label } from "asana/web/ui/forms/label/label";
import { HelperTextLayout } from "asana/web/ui/forms/text_input/helper_text_layout";
import { TextInput } from "asana/web/ui/forms/text_input/text_input";
import { useFormLabel } from "asana/web/ui/forms/use_form_label";
import * as UniqueId from "asana/web/ui/util/unique_id";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "HelperText",
    category: "Sol forms - inputs",
}, s => s.install(uiServiceSet), t => {
    example("default helper text", () => {
        return (<HelperText>
                    Your teammates will get an email that gives them access to your team.
                </HelperText>);
    });
    example("accessible, with associated control", () => {
        const { labelProps, inputProps } = useFormLabel();
        const helperTextId = UniqueId.useUniqueId();
        return (<HelperTextLayout description={<HelperText id={helperTextId}>First and last</HelperText>}>
                    <FormRowLayout label={<Label {...labelProps} services={t.services}>
                                Name
                            </Label>} labelPlacement={LabelPlacement.Top}>
                        <TextInput id={inputProps.id} aria-describedby={helperTextId} aria-labelledby={inputProps["aria-labelledby"]} services={t.services}/>
                    </FormRowLayout>
                </HelperTextLayout>);
    });
    example("accessible, with associated disabled control", () => {
        const { labelProps, inputProps } = useFormLabel();
        const helperTextId = UniqueId.useUniqueId();
        return (<HelperTextLayout description={<HelperText isDisabled id={helperTextId}>
                            First and last
                        </HelperText>}>
                    <FormRowLayout label={<Label {...labelProps} services={t.services}>
                                Name
                            </Label>} labelPlacement={LabelPlacement.Top}>
                        <TextInput disabled id={inputProps.id} aria-describedby={helperTextId} aria-labelledby={inputProps["aria-labelledby"]} services={t.services}/>
                    </FormRowLayout>
                </HelperTextLayout>);
    });
});
