import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type RadioOrCheckboxGroupProps, RadioOrCheckboxGroup, } from "asana/web/ui/forms/checkable_inputs/radio_or_checkbox_group";
import * as RadioOrCheckboxGroupTesting from "asana/web/ui/forms/checkable_inputs/radio_or_checkbox_group_testing";
import { RadioWithLabel, type RadioWithLabelProps, } from "asana/web/ui/forms/checkable_inputs/radio_with_label";
import { Label } from "asana/web/ui/forms/label/label";
import { BoardIcon } from "asana/web/ui/icons/board_icon";
import { CalendarIcon } from "asana/web/ui/icons/calendar_icon";
import type { IconProps } from "asana/web/ui/icons/icon";
import { ListLineIcon } from "asana/web/ui/icons/list_line_icon";
import { TimelineIcon } from "asana/web/ui/icons/timeline_icon";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
import React from "react";
examplesSuite({
    name: "RadioOrCheckboxGroup",
    category: "Sol forms - inputs",
}, s => s.install(uiServiceSet), t => {
    function render(overrideProps: Partial<RadioOrCheckboxGroupProps> = {}) {
        return <RadioOrCheckboxGroup {...overrideProps}>{[]}</RadioOrCheckboxGroup>;
    }
    example("radios", () => {
        return render({
            children: RadioOrCheckboxGroupTesting.createRadios(4, t.services),
        });
    });
    example("radios, with title", () => {
        return render({
            children: RadioOrCheckboxGroupTesting.createRadios(3, t.services),
            title: <Label services={t.services}>Choose an option</Label>,
        });
    });
    example("radios, with larger `titleGap`", () => {
        return render({
            children: RadioOrCheckboxGroupTesting.createRadios(3, t.services),
            title: <Label services={t.services}>Choose an option</Label>,
            titleGap: "spacing-32",
        });
    });
    example("radios, with larger `gap`", () => {
        return render({
            children: RadioOrCheckboxGroupTesting.createRadios(3, t.services),
            title: <Label services={t.services}>Choose an option</Label>,
            gap: "spacing-32",
        });
    });
    example("checkboxes", () => {
        return render({
            children: RadioOrCheckboxGroupTesting.createCheckboxes(5, t.services),
        });
    });
    example("checkboxes, with title", () => {
        return render({
            children: RadioOrCheckboxGroupTesting.createCheckboxes(4, t.services),
            title: <Label services={t.services}>Choose some options</Label>,
        });
    });
    example("checkboxes, with larger `titleGap`", () => {
        return render({
            children: RadioOrCheckboxGroupTesting.createCheckboxes(3, t.services),
            title: <Label services={t.services}>Choose some options</Label>,
            titleGap: "spacing-32",
        });
    });
    example("checkboxes, with larger `gap`", () => {
        return render({
            children: RadioOrCheckboxGroupTesting.createCheckboxes(3, t.services),
            title: <Label services={t.services}>Choose some options</Label>,
            gap: "spacing-32",
        });
    });
    example("icons, with label", () => {
        const commonProps: Pick<RadioWithLabelProps, "align" | "name" | "onChange" | "services"> = {
            align: "center",
            name: "with-icon",
            onChange: Functions.noop,
            services: t.services,
        };
        function createRow(icon: React.ReactElement<IconProps>, label: string, isChecked = false) {
            return (<RadioWithLabel isChecked={isChecked} {...commonProps}>
                        <div style={{
                    display: "flex",
                    alignItems: "center",
                }}>
                            <div style={{
                    marginRight: 5,
                }}>
                                {icon}
                            </div>
                            <Label services={t.services}>{label}</Label>
                        </div>
                    </RadioWithLabel>);
        }
        return render({
            title: <Label services={t.services}>Default view</Label>,
            children: [
                createRow(<ListLineIcon size="small"/>, "List"),
                createRow(<BoardIcon size="small"/>, "Board", true),
                createRow(<TimelineIcon size="small"/>, "Timeline"),
                createRow(<CalendarIcon size="small"/>, "Calendar"),
            ],
        });
    });
});
