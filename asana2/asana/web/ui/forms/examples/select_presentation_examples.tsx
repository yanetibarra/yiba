import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { MultiSelectItemPresentation } from "asana/web/ui/forms/selects/presentation/multi_select_item_presentation";
import { SelectPresentation } from "asana/web/ui/forms/selects/presentation/select_presentation";
import { SingleSelectItemPresentation } from "asana/web/ui/forms/selects/presentation/single_select_item_presentation";
import { SelectSeparator } from "asana/web/ui/forms/selects/util/select_separator";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "SelectPresentation",
    category: "Sol forms - selects",
}, s => s.install(uiServiceSet), t => {
    example("single select", () => {
        const { services } = t;
        return (<SelectPresentation services={services}>
                    <SingleSelectItemPresentation services={services} isSelected={false}>
                        Option item 1
                    </SingleSelectItemPresentation>
                    <SingleSelectItemPresentation services={services} isSelected>
                        Option item 2
                    </SingleSelectItemPresentation>
                    <SingleSelectItemPresentation services={services} isSelected={false}>
                        Option item 3
                    </SingleSelectItemPresentation>
                    <SingleSelectItemPresentation services={services} isDisabled isSelected={false}>
                        Option item 4 (disabled)
                    </SingleSelectItemPresentation>
                </SelectPresentation>);
    });
    example("multi select", () => {
        const { services } = t;
        return (<SelectPresentation services={services} className="SelectPresentationExamples-constrainedMenu">
                    <MultiSelectItemPresentation services={services} isChecked={false}>
                        Option item 1
                    </MultiSelectItemPresentation>
                    <MultiSelectItemPresentation services={services} isChecked>
                        Option item 2
                    </MultiSelectItemPresentation>
                    <MultiSelectItemPresentation services={services} isChecked={false}>
                        Option item 3
                    </MultiSelectItemPresentation>
                    <MultiSelectItemPresentation services={services} isChecked={false}>
                        Option item 4
                    </MultiSelectItemPresentation>
                    <SelectSeparator />
                    <MultiSelectItemPresentation services={services} isChecked={false}>
                        Option item 5
                    </MultiSelectItemPresentation>
                    <MultiSelectItemPresentation services={services} isChecked>
                        Option item 6
                    </MultiSelectItemPresentation>
                    <MultiSelectItemPresentation services={services} isChecked>
                        Option item 7 with a super long name
                    </MultiSelectItemPresentation>
                </SelectPresentation>);
    });
});
