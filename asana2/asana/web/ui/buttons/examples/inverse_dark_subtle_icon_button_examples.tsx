import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type InverseDarkSubtleIconButtonProps, InverseDarkSubtleIconButton, } from "asana/web/ui/buttons/icon_buttons/inverse_dark_subtle_icon_button";
import { SubtaskIcon } from "asana/web/ui/icons/subtask_icon";
import cx from "asana/web/ui/util/class_names";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "InverseDarkSubtleIconButton",
    category: "Sol buttons",
}, s => s.install(uiServiceSet), t => {
    function render(backgroundSentiment: string, props?: Partial<InverseDarkSubtleIconButtonProps>) {
        return (<div className={cx("InverseDarkSubtleIconButtonExamples", `InverseDarkSubtleIconButtonExamples--${backgroundSentiment}`)}>
                    <InverseDarkSubtleIconButton services={t.services} icon={<SubtaskIcon />} aria-label="An icon button" {...props}/>
                </div>);
    }
    ["success", "warning", "danger"].forEach((backgroundSentiment: string) => {
        suite(`on ${backgroundSentiment}-background-strong`, () => {
            example(`on ${backgroundSentiment}-background-strong`, () => {
                return render(backgroundSentiment, {});
            });
            example(`disabled on ${backgroundSentiment}-background-strong`, () => {
                return render(backgroundSentiment, { isDisabled: true });
            });
        });
    });
});
