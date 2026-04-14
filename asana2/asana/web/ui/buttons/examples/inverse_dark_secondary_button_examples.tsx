import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type InverseDarkSecondaryButtonProps, InverseDarkSecondaryButton, } from "asana/web/ui/buttons/inverse_dark_secondary_button";
import { AutomationMiniIcon } from "asana/web/ui/icons/automation_mini_icon";
import cx from "asana/web/ui/util/class_names";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "InverseDarkSecondaryButton",
    category: "Sol buttons",
}, s => s.install(uiServiceSet), t => {
    function render(backgroundSentiment: string, props?: Partial<InverseDarkSecondaryButtonProps>) {
        return (<div className={cx("InverseDarkSecondaryButtonExamples", `InverseDarkSecondaryButtonExamples--${backgroundSentiment}`)}>
                    <InverseDarkSecondaryButton size="medium" services={t.services} {...props}>
                        Button
                    </InverseDarkSecondaryButton>
                </div>);
    }
    function defineExamples(backgroundSentiment: string) {
        suite(`on ${backgroundSentiment}-background-strong`, () => {
            example(`on ${backgroundSentiment}-background-strong`, () => {
                return render(backgroundSentiment, {
                    icon: <AutomationMiniIcon />,
                    children: "Click me",
                });
            });
            example(`disabled on ${backgroundSentiment}-background-strong`, () => {
                return render(backgroundSentiment, {
                    children: "Don't click me I'm scared",
                    icon: <AutomationMiniIcon />,
                    isDisabled: true,
                });
            });
        });
    }
    ["success", "warning", "danger"].map(defineExamples);
});
