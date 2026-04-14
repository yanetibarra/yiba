import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type SubtleUpsellButtonSize, type SubtleUpsellButtonProps, SubtleUpsellButton, } from "asana/web/ui/buttons/subtle_upsell_button";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "SubtleUpsellButton",
    category: "Sol buttons",
}, s => s.install(uiServiceSet), t => {
    function render(props?: Partial<SubtleUpsellButtonProps>) {
        return (<SubtleUpsellButton services={t.services} {...props}>
                    Start date
                </SubtleUpsellButton>);
    }
    function defineExamples(size: SubtleUpsellButtonSize) {
        suite(size, () => {
            example(`${size}, with a label`, () => render({ size }));
            example(`${size}, disabled`, () => render({
                isDisabled: true,
                size,
            }));
        });
    }
    (["medium", "large"] as const).map(defineExamples);
});
