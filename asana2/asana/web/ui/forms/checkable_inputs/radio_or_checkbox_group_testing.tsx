import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { type CheckboxWithLabelProps, CheckboxWithLabel, } from "asana/web/ui/forms/checkable_inputs/checkbox_with_label";
import { type RadioWithLabelProps, RadioWithLabel, } from "asana/web/ui/forms/checkable_inputs/radio_with_label";
import { Typography } from "asana/web/ui/typography/typography";
import * as UniqueId from "asana/web/ui/util/unique_id";
import * as Functions from "luna/web/tsutil/functions";
import React from "react";
export function createRadios(count: number, services: UiServiceSet): React.ReactElement<RadioWithLabelProps, string | React.JSXElementConstructor<any>>[] {
    const name = "example-" + UniqueId.claim();
    const radios: React.ReactElement<RadioWithLabelProps>[] = [];
    for (let i = 0; i < count; i++) {
        radios.push(<RadioWithLabel align="center" isChecked={i === 0} name={name} onChange={Functions.noop} services={services}>
                <Typography size="medium">{"Radio option " + (i + 1)}</Typography>
            </RadioWithLabel>);
    }
    return radios;
}
export function createCheckboxes(count: number, services: UiServiceSet): React.ReactElement<CheckboxWithLabelProps, string | React.JSXElementConstructor<any>>[] {
    const checkboxes: React.ReactElement<CheckboxWithLabelProps>[] = [];
    for (let i = 0; i < count; i++) {
        checkboxes.push(<CheckboxWithLabel align="center" isChecked={i % 2 === 0} onChange={Functions.noop} services={services}>
                <Typography size="medium">{"Checkbox option " + (i + 1)}</Typography>
            </CheckboxWithLabel>);
    }
    return checkboxes;
}
