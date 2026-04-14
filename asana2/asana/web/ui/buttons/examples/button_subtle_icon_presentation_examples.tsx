import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { ButtonSubtleIconPresentation, type ButtonSubtleIconPresentationProps, } from "asana/web/ui/buttons/presentation/button_subtle_icon_presentation";
import { SubtaskIcon } from "asana/web/ui/icons/subtask_icon";
import { SubtaskMiniIcon } from "asana/web/ui/icons/subtask_mini_icon";
import cx from "asana/web/ui/util/class_names";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "ButtonSubtleIconPresentation",
    category: "Sol buttons",
}, s => s.install(uiServiceSet), t => {
    function render(props?: Partial<ButtonSubtleIconPresentationProps>) {
        const size = props?.size ?? "medium";
        const icon = size === "small" ? <SubtaskMiniIcon /> : <SubtaskIcon />;
        return (<div className={cx({
                "ButtonSubtleIconPresentationExamples--inverseTheme": !!props?.isInverse,
            })}>
                    <ButtonSubtleIconPresentation icon={icon} services={t.services} {...props}/>
                </div>);
    }
    example("basic", () => render());
    suite("sizes", () => {
        (["small", "medium", "large"] as const).forEach(size => {
            example(`${size}`, () => render({ size }));
        });
    });
    suite("states", () => {
        example("disabled", () => render({ isDisabled: true }));
        example("expanded", () => render({ isExpanded: true }));
    });
    suite("inverse theme", () => {
        example("basic inverse", () => render({ isInverse: true }));
        (["small", "medium", "large"] as const).forEach(size => {
            example(`${size} inverse`, () => render({ isInverse: true, size }));
        });
        example("inverse disabled", () => render({ isInverse: true, isDisabled: true }));
        example("inverse expanded", () => render({ isInverse: true, isExpanded: true }));
    });
});
