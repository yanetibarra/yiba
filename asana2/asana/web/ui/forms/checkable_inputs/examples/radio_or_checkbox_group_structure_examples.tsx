import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { Legend } from "asana/web/ui/forms/checkable_inputs/legend";
import { LegendBase } from "asana/web/ui/forms/checkable_inputs/legend_base";
import { type RadioOrCheckboxGroupStructureProps, RadioOrCheckboxGroupStructure, } from "asana/web/ui/forms/checkable_inputs/radio_or_checkbox_group_structure";
import * as RadioOrCheckboxGroupTesting from "asana/web/ui/forms/checkable_inputs/radio_or_checkbox_group_testing";
import { RadioWithLabel, type RadioWithLabelProps, } from "asana/web/ui/forms/checkable_inputs/radio_with_label";
import { Label } from "asana/web/ui/forms/label/label";
import { TextInput } from "asana/web/ui/forms/text_input/text_input";
import { BoardIcon } from "asana/web/ui/icons/board_icon";
import { CalendarIcon } from "asana/web/ui/icons/calendar_icon";
import type { IconProps } from "asana/web/ui/icons/icon";
import { ListLineIcon } from "asana/web/ui/icons/list_line_icon";
import { TimelineIcon } from "asana/web/ui/icons/timeline_icon";
import { HStack } from "asana/web/ui/stack/h_stack";
import { VStack } from "asana/web/ui/stack/v_stack";
import { TypographyPresentation } from "asana/web/ui/typography/presentation/typography_presentation";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
import React from "react";
examplesSuite({
    name: "RadioOrCheckboxGroupStructure",
    category: "Sol forms - inputs",
}, s => s.install(uiServiceSet), t => {
    function render(overrideProps: Partial<RadioOrCheckboxGroupStructureProps> = {}) {
        return (<RadioOrCheckboxGroupStructure {...overrideProps}>
                    {overrideProps.children}
                </RadioOrCheckboxGroupStructure>);
    }
    example("radios", () => {
        return render({
            children: RadioOrCheckboxGroupTesting.createRadios(3, t.services),
            legend: <Legend>Choose an option</Legend>,
        });
    });
    example("radios, with larger `legendGap`", () => {
        return render({
            children: RadioOrCheckboxGroupTesting.createRadios(3, t.services),
            legend: <Legend>Choose an option</Legend>,
            legendGap: "spacing-24",
        });
    });
    example("radios, with larger `gap`", () => {
        return render({
            children: RadioOrCheckboxGroupTesting.createRadios(3, t.services),
            legend: <Legend>Choose an option</Legend>,
            gap: "spacing-32",
        });
    });
    example("checkboxes", () => {
        return render({
            children: RadioOrCheckboxGroupTesting.createCheckboxes(3, t.services),
            legend: <Legend>Choose some options</Legend>,
        });
    });
    example("checkboxes, with larger `legendGap`", () => {
        return render({
            children: RadioOrCheckboxGroupTesting.createCheckboxes(3, t.services),
            legend: <Legend>Choose some options</Legend>,
            legendGap: "spacing-24",
        });
    });
    example("checkboxes, with larger `gap`", () => {
        return render({
            children: RadioOrCheckboxGroupTesting.createCheckboxes(3, t.services),
            legend: <Legend>Choose some options</Legend>,
            gap: "spacing-32",
        });
    });
    example("with non-standard children", () => {
        const commonProps: Pick<RadioWithLabelProps, "align" | "name" | "onChange" | "services"> = {
            align: "center",
            name: "with-icon",
            onChange: Functions.noop,
            services: t.services,
        };
        function createRow(icon: React.ReactElement<IconProps>, label: string, isChecked = false) {
            return (<RadioWithLabel isChecked={isChecked} {...commonProps}>
                        <HStack align="center" gap="spacing-4">
                            {icon}
                            <Label services={t.services}>{label}</Label>
                        </HStack>
                    </RadioWithLabel>);
        }
        return render({
            legendGap: "spacing-16",
            legend: (<TypographyPresentation size="h5" as={LegendBase}>
                        Choose some options
                    </TypographyPresentation>),
            children: [
                createRow(<ListLineIcon size="small"/>, "List"),
                createRow(<BoardIcon size="small"/>, "Board", true),
                createRow(<TimelineIcon size="small"/>, "Timeline"),
                createRow(<CalendarIcon size="small"/>, "Calendar"),
            ],
        });
    });
    example("with conditionally revealed children", () => {
        const [selectedItem, setSelectedItem] = React.useState("Board");
        const [otherView, setOtherView] = React.useState("");
        const commonProps: Pick<RadioWithLabelProps, "align" | "services"> = {
            align: "center",
            services: t.services,
        };
        function createRow(label: string, overrideProps: Partial<RadioWithLabelProps> = {}) {
            return (<RadioWithLabel isChecked={selectedItem === label} name={label} onChange={() => setSelectedItem(label)} {...commonProps} {...overrideProps}>
                        <VStack gap="spacing-4">
                            <Label services={t.services}>{label}</Label>
                            {label === "Other" && selectedItem === "Other" && (<TextInput placeholder="Provide a view" name="OtherProjectView" value={otherView} onChange={event => setOtherView(event.target.value)} services={t.services}/>)}
                        </VStack>
                    </RadioWithLabel>);
        }
        return render({
            legendGap: "spacing-16",
            legend: (<TypographyPresentation size="h5" as={LegendBase}>
                        What's your favorite project view?
                    </TypographyPresentation>),
            children: [
                createRow("List"),
                createRow("Board"),
                createRow("Timeline"),
                createRow("Calendar"),
                createRow("Other", { align: "top" }),
            ],
        });
    });
});
