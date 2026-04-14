import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type SubtleButtonSize, type SubtleButtonProps, SubtleButton, } from "asana/web/ui/buttons/subtle_button";
import { AutomationMiniIcon } from "asana/web/ui/icons/automation_mini_icon";
import { ChevronDownMiniIcon } from "asana/web/ui/icons/chevron_down_mini_icon";
import { RocketIcon } from "asana/web/ui/icons/rocket_icon";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "SubtleButton",
    category: "Sol buttons",
}, s => s.install(uiServiceSet), t => {
    function render(props: Partial<SubtleButtonProps>) {
        return (<SubtleButton services={t.services} {...props}>
                    Button
                </SubtleButton>);
    }
    function defineExamples(size: SubtleButtonSize) {
        suite(`${size}`, () => {
            example(`${size}, with a label`, () => {
                return render({
                    size,
                });
            });
            example(`${size}, compact, with a label`, () => {
                return render({
                    isCompact: true,
                    size,
                });
            });
            example(`${size}, compact, with an icon`, () => {
                return render({
                    icon: size === "small" || size === "medium" ? (<AutomationMiniIcon />) : (<RocketIcon />),
                    isCompact: true,
                    size,
                });
            });
            example(`${size}, with a left icon`, () => {
                return render({
                    icon: size === "small" || size === "medium" ? (<AutomationMiniIcon />) : (<RocketIcon />),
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
            example(`${size}, expanded`, () => {
                return render({
                    children: "Don't mind me",
                    isExpanded: true,
                    size,
                });
            });
            example(`${size}, expanded with an icon`, () => {
                return render({
                    children: "Don't mind me",
                    isExpanded: true,
                    size,
                    icon: size === "small" || size === "medium" ? (<AutomationMiniIcon />) : (<RocketIcon />),
                });
            });
            example(`${size}, disabled`, () => {
                return render({
                    children: "Don't mind me",
                    isDisabled: true,
                    size,
                });
            });
            example(`${size}, disabled with an icon`, () => {
                return render({
                    children: "Don't mind me",
                    isDisabled: true,
                    size,
                    icon: size === "small" || size === "medium" ? (<AutomationMiniIcon />) : (<RocketIcon />),
                });
            });
        });
    }
    (["small", "medium", "large"] as const).map(size => defineExamples(size));
});
