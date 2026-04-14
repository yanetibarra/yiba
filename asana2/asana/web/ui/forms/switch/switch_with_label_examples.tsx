import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { SwitchWithLabel } from "asana/web/ui/forms/switch/switch_with_label";
import { loremIpsum } from "luna/web/test_data_generator/index";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
examplesSuite({
    name: "SwitchWithLabel",
    category: "Sol forms - other",
}, s => s.install(uiServiceSet), t => {
    example("On with short label", () => {
        return (<SwitchWithLabel isChecked setChecked={Functions.noop} services={t.services}>
                    Sort within sections
                </SwitchWithLabel>);
    });
    example("Off with short label", () => {
        return (<SwitchWithLabel isChecked={false} setChecked={Functions.noop} services={t.services}>
                    Label
                </SwitchWithLabel>);
    });
    example("On Disabled with label", () => {
        return (<SwitchWithLabel isChecked isDisabled setChecked={Functions.noop} services={t.services}>
                    Sort within sections
                </SwitchWithLabel>);
    });
    example("Off with long label", () => {
        return (<SwitchWithLabel isChecked={false} setChecked={Functions.noop} services={t.services}>
                    {loremIpsum({ sentenceCount: 1 })}
                </SwitchWithLabel>);
    });
    example("Off Disabled with long label", () => {
        return (<SwitchWithLabel isChecked={false} isDisabled setChecked={Functions.noop} services={t.services}>
                    {loremIpsum({ sentenceCount: 1 })}
                </SwitchWithLabel>);
    });
    (["top", "center"] as const).forEach(align => {
        example(`Align = ${align}`, () => {
            return (<SwitchWithLabel align={align} isChecked setChecked={Functions.noop} services={t.services}>
                        {loremIpsum({ sentenceCount: 1 })}
                    </SwitchWithLabel>);
        });
    });
});
