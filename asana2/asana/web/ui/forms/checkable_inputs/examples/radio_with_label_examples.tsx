import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type RadioWithLabelProps, RadioWithLabel, } from "asana/web/ui/forms/checkable_inputs/radio_with_label";
import * as UniqueId from "asana/web/ui/util/unique_id";
import { loremIpsum } from "luna/web/test_data_generator/index";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
examplesSuite({
    name: "RadioWithLabel",
    category: "Sol forms - inputs",
}, s => s.install(uiServiceSet), t => {
    const label = "Label";
    function render(props: Partial<RadioWithLabelProps>) {
        return (<RadioWithLabel isChecked name={"RadioTest" + UniqueId.claim()} onChange={Functions.noop} services={t.services} {...props}>
                    {label}
                </RadioWithLabel>);
    }
    example("Checked", () => {
        return render({ isChecked: true });
    });
    example("Not Checked", () => {
        return render({ isChecked: false });
    });
    example("Checked Disabled", () => {
        return render({ isChecked: true, isDisabled: true });
    });
    example("Not Checked Disabled", () => {
        return render({ isChecked: false, isDisabled: true });
    });
    (["top", "center"] as const).forEach(align => {
        example(`Align = ${align}`, () => {
            return (<RadioWithLabel align={align} name={"RadioTest" + UniqueId.claim()} isChecked onChange={Functions.noop} services={t.services}>
                        {loremIpsum({ sentenceCount: 1 })}
                    </RadioWithLabel>);
        });
    });
});
