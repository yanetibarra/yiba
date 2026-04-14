import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type ButtonRadioProps, ButtonRadio } from "asana/web/ui/buttons/forms/button_radio";
import { cx } from "asana/web/ui/util/class_names";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
import React from "react";
examplesSuite({
    name: "ButtonRadio",
    category: "Sol buttons",
}, s => s.install(uiServiceSet), t => {
    function render(overrideProps: Partial<ButtonRadioProps>) {
        return (<div className={cx({ "ButtonRadioExamples-inverse": overrideProps.isInverse }, "ButtonRadioExamples")}>
                    <ButtonRadio isStretched={false} isSelected={false} isDisabled={false} onClick={Functions.noop} services={t.services} {...overrideProps}>
                        Any
                    </ButtonRadio>
                </div>);
    }
    for (const isInverse of [false, true]) {
        const mode = isInverse ? "Inverse" : "Default";
        suite(`${mode} color mode`, () => {
            example("Full Button, not selected", () => {
                return render({
                    isStretched: true,
                    isInverse,
                });
            });
            example("Full Button, selected", () => {
                return render({
                    isStretched: true,
                    isSelected: true,
                    isInverse,
                });
            });
            example("Full Button, disabled", () => {
                return render({
                    isStretched: true,
                    isDisabled: true,
                    disabledTooltipText: "This option cannot be selected",
                    isInverse,
                });
            });
            example("Compact Button, not selected", () => {
                return render({ isInverse });
            });
            example("Compact Button, selected", () => {
                return render({
                    isSelected: true,
                    isInverse,
                });
            });
            example("Compact Button, disabled", () => {
                return render({
                    isDisabled: true,
                    disabledTooltipText: "This option cannot be selected",
                    isInverse,
                });
            });
        });
    }
    suite("Button sizes", () => {
        example("Small size", () => {
            return render({
                size: "small",
                isSelected: true,
            });
        });
        example("Medium size", () => {
            return render({
                size: "medium",
                isSelected: true,
            });
        });
        example("Large size", () => {
            return render({
                size: "large",
                isSelected: true,
            });
        });
        example("Xlarge size", () => {
            return render({
                size: "xlarge",
                isSelected: true,
            });
        });
    });
});
