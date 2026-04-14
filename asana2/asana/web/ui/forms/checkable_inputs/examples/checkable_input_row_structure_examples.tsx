import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type CheckboxWithLabelProps, CheckboxWithLabel, } from "asana/web/ui/forms/checkable_inputs/checkbox_with_label";
import { type RadioWithLabelProps, RadioWithLabel, } from "asana/web/ui/forms/checkable_inputs/radio_with_label";
import { type SwitchWithLabelProps, SwitchWithLabel, } from "asana/web/ui/forms/switch/switch_with_label";
import { Typography } from "asana/web/ui/typography/typography";
import { loremIpsum } from "luna/web/test_data_generator/index";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
import React from "react";
examplesSuite({
    name: "CheckableInputRowStructure",
    category: "Sol forms - inputs",
}, s => s.install(uiServiceSet), t => {
    const shortLabel = <Typography size="medium">Hello!</Typography>;
    const longLabel = <Typography size="medium">{loremIpsum({ sentenceCount: 3 })}</Typography>;
    function renderCheckboxWithLabel(props: Partial<CheckboxWithLabelProps>, children: React.ReactNode) {
        return (<CheckboxWithLabel isChecked={false} onChange={Functions.noop} services={t.services} {...props}>
                    {children}
                </CheckboxWithLabel>);
    }
    function renderRadioWithLabel(props: Partial<RadioWithLabelProps>, children: React.ReactNode) {
        return (<RadioWithLabel isChecked={false} name="CheckableInputRowStructureExamples-radio" onChange={Functions.noop} services={t.services} {...props}>
                    {children}
                </RadioWithLabel>);
    }
    function renderSwitchWithLabel(props: Partial<SwitchWithLabelProps>, children: React.ReactNode) {
        return (<SwitchWithLabel isChecked={false} setChecked={Functions.noop} services={t.services} {...props}>
                    {children}
                </SwitchWithLabel>);
    }
    [
        {
            inputType: "checkbox",
            renderInput: renderCheckboxWithLabel,
        },
        {
            inputType: "radio",
            renderInput: renderRadioWithLabel,
        },
        {
            inputType: "switch",
            renderInput: renderSwitchWithLabel,
        },
    ].forEach(({ inputType, renderInput }) => {
        suite(`with ${inputType}`, () => {
            example("with short label, alignment = top", () => {
                return renderInput({
                    align: "top",
                }, shortLabel);
            });
            example("with short label, alignment = center", () => {
                return renderInput({
                    align: "center",
                }, shortLabel);
            });
            example("with long label, alignment = top", () => {
                return renderInput({
                    align: "top",
                }, longLabel);
            });
            example("with long label, alignment = center", () => {
                return renderInput({
                    align: "center",
                }, longLabel);
            });
        });
    });
});
