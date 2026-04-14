import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { ButtonGroup } from "asana/web/ui/buttons/button_group/button_group";
import { ButtonCheckbox, type ButtonCheckboxProps, } from "asana/web/ui/buttons/forms/button_checkbox";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
import React, { useState } from "react";
examplesSuite({
    name: "ButtonCheckbox",
    category: "Sol buttons",
}, s => s.install(uiServiceSet), t => {
    function render(overrideProps: Partial<ButtonCheckboxProps>) {
        return (<ButtonCheckbox label="Any" checked={false} isDisabled={false} onClick={Functions.noop} services={t.services} {...overrideProps}/>);
    }
    example("default", () => {
        return render({});
    });
    example("checked", () => {
        return render({ checked: true });
    });
    example("disabled", () => {
        return render({ isDisabled: true });
    });
    example("interactive example", () => {
        const [isChecked, setIsChecked] = useState(false);
        return render({
            checked: isChecked,
            onClick: () => setIsChecked(prev => !prev),
        });
    });
    example("As a group of buttons", () => {
        const [checkboxes, setCheckboxes] = React.useState({
            one: false,
            two: true,
            three: false,
            four: false,
        });
        return (<ButtonGroup>
                    <ButtonCheckbox label="One" checked={checkboxes.one} isDisabled={false} onClick={() => setCheckboxes(prev => ({ ...prev, one: !prev.one }))} services={t.services}/>
                    <ButtonCheckbox label="Two" checked={checkboxes.two} isDisabled={false} onClick={() => setCheckboxes(prev => ({ ...prev, two: !prev.two }))} services={t.services}/>
                    <ButtonCheckbox label="Three" checked={checkboxes.three} isDisabled={false} onClick={() => setCheckboxes(prev => ({ ...prev, three: !prev.three }))} services={t.services}/>
                    <ButtonCheckbox label="Four" checked={checkboxes.four} isDisabled={false} onClick={() => setCheckboxes(prev => ({ ...prev, four: !prev.four }))} services={t.services}/>
                </ButtonGroup>);
    });
    suite("Sizes", () => {
        (["small", "medium", "large", "xlarge"] as const).forEach(size => {
            example(`${size}`, () => {
                return render({
                    size,
                    checked: true,
                });
            });
        });
    });
});
