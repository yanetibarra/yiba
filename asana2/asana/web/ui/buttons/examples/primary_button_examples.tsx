import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type PrimaryButtonProps, PrimaryButton } from "asana/web/ui/buttons/primary_button";
import { ChevronDownMiniIcon } from "asana/web/ui/icons/chevron_down_mini_icon";
import { RocketIcon } from "asana/web/ui/icons/rocket_icon";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "PrimaryButton",
    category: "Sol buttons",
}, s => s.install(uiServiceSet), t => {
    function render(props: Partial<PrimaryButtonProps>) {
        return (<PrimaryButton services={t.services} {...props}>
                    Button
                </PrimaryButton>);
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
            example(`${size}, with a right icon`, () => {
                return render({
                    children: "Select one",
                    rightIcon: <ChevronDownMiniIcon />,
                    size,
                });
            });
        });
    });
});
