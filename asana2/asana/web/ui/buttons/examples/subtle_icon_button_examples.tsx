import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type SubtleIconButtonProps, SubtleIconButton, } from "asana/web/ui/buttons/icon_buttons/subtle_icon_button";
import type { ThemeableIconButtonIcon } from "asana/web/ui/buttons/presentation/themeable_icon_button";
import { SubtaskIcon } from "asana/web/ui/icons/subtask_icon";
import { SubtaskMiniIcon } from "asana/web/ui/icons/subtask_mini_icon";
import cx from "asana/web/ui/util/class_names";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "SubtleIconButton",
    category: "Sol buttons",
}, s => s.install(uiServiceSet), t => {
    function render(props: Partial<SubtleIconButtonProps>) {
        const icon: ThemeableIconButtonIcon = props.size === "small" ? <SubtaskMiniIcon /> : <SubtaskIcon />;
        return (<div className={cx({
                "SubtleIconButtonExamples--inverseTheme": !!props.isInverse,
            })}>
                    <SubtleIconButton services={t.services} icon={icon} aria-label="An icon button" {...props}/>
                </div>);
    }
    [false, true].map(isInverse => {
        const inverseLabel = isInverse ? "inverse, " : "";
        (["small", "medium", "large"] as const).forEach(size => {
            suite(`${inverseLabel}${size}`, () => {
                example(`${inverseLabel}${size}, enabled`, () => {
                    return render({ isInverse, size });
                });
                example(`${inverseLabel}${size}, expanded`, () => {
                    return render({ isInverse, size, "aria-expanded": true });
                });
                example(`${inverseLabel}${size}, disabled`, () => {
                    return render({ isInverse, size, isDisabled: true });
                });
            });
        });
    });
});
