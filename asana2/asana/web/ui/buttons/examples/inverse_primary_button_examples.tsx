import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type InversePrimaryButtonProps, InversePrimaryButton, } from "asana/web/ui/buttons/inverse_primary_button";
import { RocketIcon } from "asana/web/ui/icons/rocket_icon";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "InversePrimaryButton",
    category: "Sol buttons",
}, s => s.install(uiServiceSet), t => {
    function render(props: Partial<InversePrimaryButtonProps>) {
        return (<div className="InversePrimaryButtonExamples--background">
                    <InversePrimaryButton services={t.services} {...props}>
                        Button
                    </InversePrimaryButton>
                </div>);
    }
    (["medium", "large", "xlarge"] as const).forEach(size => {
        suite(`${size}`, () => {
            example(`${size}, with a label`, () => {
                return render({
                    size,
                });
            });
            example(`${size}, with an icon`, () => {
                return render({
                    icon: <RocketIcon />,
                    size,
                });
            });
            example(`${size}, disabled`, () => {
                return render({
                    isDisabled: true,
                    size,
                });
            });
            example(`${size}, disabled with an icon`, () => {
                return render({
                    icon: <RocketIcon />,
                    isDisabled: true,
                    size,
                });
            });
        });
    });
});
