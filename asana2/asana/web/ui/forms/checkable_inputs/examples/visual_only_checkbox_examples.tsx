import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { CheckboxCard } from "asana/web/ui/card/checkbox_card";
import { CheckableInputRowStructure } from "asana/web/ui/forms/checkable_inputs/checkable_input_row_structure";
import { VisualOnlyCheckbox } from "asana/web/ui/forms/checkable_inputs/visual_only_checkbox";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "VisualOnlyCheckbox",
    category: "Sol forms - inputs",
}, s => s.install(uiServiceSet), t => {
    example("Not Checked", () => {
        return <VisualOnlyCheckbox checked={false} services={t.services}/>;
    });
    example("Checked", () => {
        return <VisualOnlyCheckbox checked services={t.services}/>;
    });
    example("Checked Disabled", () => {
        return <VisualOnlyCheckbox checked disabled services={t.services}/>;
    });
    example("Not Checked Disabled", () => {
        return <VisualOnlyCheckbox checked={false} disabled services={t.services}/>;
    });
    example("Partially Checked", () => {
        return <VisualOnlyCheckbox checked isIndeterminate services={t.services}/>;
    });
    example("Partially Checked Disabled", () => {
        return <VisualOnlyCheckbox checked isIndeterminate disabled services={t.services}/>;
    });
    example("in a CheckboxCard", () => {
        const [isChecked, setIsChecked] = React.useState(false);
        return (<CheckboxCard isSelected={isChecked} onChange={() => setIsChecked(!isChecked)} services={t.services} value="lists">
                    <CheckableInputRowStructure input={<VisualOnlyCheckbox checked={isChecked} services={t.services}/>}>
                        <div>
                            This card renders a hidden checkbox. The visible checkbox to the left of
                            this label is purely decorative and invisible to screen readers. It is
                            important to hide this visible checkbox from screen readers and remove
                            it from the tab index. Otherwise, users can access duplicative
                            checkboxes.
                        </div>
                    </CheckableInputRowStructure>
                </CheckboxCard>);
    });
});
