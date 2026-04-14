import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { LabelPlacement, FormRowLayout } from "asana/web/ui/forms/form_row_layout";
import { Label } from "asana/web/ui/forms/label/label";
import { AutogrowTextarea } from "asana/web/ui/forms/text_input/autogrow_textarea";
import { TextInput } from "asana/web/ui/forms/text_input/text_input";
import { useFormLabel } from "asana/web/ui/forms/use_form_label";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
examplesSuite({
    name: "FormRowLayout",
    category: "Sol forms - inputs",
}, s => s.install(uiServiceSet), t => {
    [LabelPlacement.Top, LabelPlacement.Left].forEach(labelPlacement => {
        suite(`${LabelPlacement[labelPlacement]} label`, () => {
            example(`${LabelPlacement[labelPlacement]} label, with a text input`, () => {
                const { labelProps, inputProps } = useFormLabel();
                return (<FormRowLayout label={<Label {...labelProps} services={t.services}>
                                    Name
                                </Label>} labelPlacement={labelPlacement}>
                            <TextInput id={inputProps.id} aria-labelledby={inputProps["aria-labelledby"]} services={t.services}/>
                        </FormRowLayout>);
            });
            example(`${LabelPlacement[labelPlacement]} label, with an optional text input`, () => {
                const { labelProps, inputProps } = useFormLabel();
                return (<FormRowLayout label={<Label {...labelProps} services={t.services}>
                                        Name (optional)
                                    </Label>} labelPlacement={labelPlacement}>
                                <TextInput id={inputProps.id} aria-labelledby={inputProps["aria-labelledby"]} services={t.services}/>
                            </FormRowLayout>);
            });
            example(`${LabelPlacement[labelPlacement]} label, with a required text input`, () => {
                const { labelProps, inputProps } = useFormLabel();
                return (<FormRowLayout label={<Label {...labelProps} isRequired services={t.services}>
                                        Name
                                    </Label>} labelPlacement={labelPlacement}>
                                <TextInput id={inputProps.id} aria-labelledby={inputProps["aria-labelledby"]} services={t.services}/>
                            </FormRowLayout>);
            });
            example(`${LabelPlacement[labelPlacement]} label, with a long field name`, () => {
                const { labelProps, inputProps } = useFormLabel();
                return (<FormRowLayout label={<Label {...labelProps} services={t.services}>
                                    Purchase order (PO) number
                                </Label>} labelPlacement={labelPlacement}>
                            <TextInput id={inputProps.id} aria-labelledby={inputProps["aria-labelledby"]} services={t.services}/>
                        </FormRowLayout>);
            });
            example(`${LabelPlacement[labelPlacement]} label, with a taller input`, () => {
                const { labelProps, inputProps } = useFormLabel();
                return (<FormRowLayout label={<Label {...labelProps} services={t.services}>
                                    Description
                                </Label>} labelPlacement={labelPlacement}>
                            <AutogrowTextarea id={inputProps.id} aria-labelledby={inputProps["aria-labelledby"]} onChange={Functions.noop} services={t.services}/>
                        </FormRowLayout>);
            });
            example(`${LabelPlacement[labelPlacement]} label, with long contents`, () => {
                return (<FormRowLayout label={<Label services={t.services}>About us</Label>} labelPlacement={labelPlacement}>
                            Asana powers businesses by organizing work in one connected space. More
                            than 100,000 paying organizations and millions of teams worldwide use
                            Asana to focus on the work that counts.
                        </FormRowLayout>);
            });
        });
    });
});
