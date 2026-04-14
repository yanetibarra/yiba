import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { CheckboxWithLabel } from "asana/web/ui/forms/checkable_inputs/checkbox_with_label";
import { loremIpsum } from "luna/web/test_data_generator/index";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
examplesSuite({
    name: "CheckboxWithLabel",
    category: "Sol forms - inputs",
}, s => s.install(uiServiceSet), t => {
    example("Checked with label", () => {
        return (<CheckboxWithLabel isChecked onChange={Functions.noop} services={t.services}>
                    Label
                </CheckboxWithLabel>);
    });
    example("Checked with long label", () => {
        return (<CheckboxWithLabel isChecked onChange={Functions.noop} services={t.services}>
                    {loremIpsum({ sentenceCount: 3 })}
                </CheckboxWithLabel>);
    });
    example("Checked Disabled with label", () => {
        return (<CheckboxWithLabel isChecked isDisabled onChange={Functions.noop} services={t.services}>
                    option 1
                </CheckboxWithLabel>);
    });
    example("Checked Disabled with long label", () => {
        return (<CheckboxWithLabel isChecked isDisabled onChange={Functions.noop} services={t.services}>
                    {loremIpsum({ sentenceCount: 3 })}
                </CheckboxWithLabel>);
    });
    (["top", "center"] as const).forEach(align => {
        example(`Align = ${align}`, () => {
            return (<CheckboxWithLabel align={align} isChecked onChange={Functions.noop} services={t.services}>
                        {loremIpsum({ sentenceCount: 3 })}
                    </CheckboxWithLabel>);
        });
    });
});
