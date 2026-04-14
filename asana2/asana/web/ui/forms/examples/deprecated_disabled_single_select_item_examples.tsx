import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { Select } from "asana/web/ui/forms/selects/select/select";
import { DeprecatedDisabledSingleSelectItem } from "asana/web/ui/forms/selects/select_item/deprecated_disabled_single_select_item";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "DeprecatedDisabledSingleSelectItem",
    category: "Sol forms - selects",
}, s => s.install(uiServiceSet), t => {
    example("disabled single select option item that is selected", () => {
        const { services } = t;
        return (<Select selectionType="single" services={services} onHide={() => { }}>
                    <DeprecatedDisabledSingleSelectItem services={services} isSelected parentFileName="disabled_single_select_item_examples.tsx">
                        Option item
                    </DeprecatedDisabledSingleSelectItem>
                </Select>);
    });
    example("disabled single select option item that is not selected", () => {
        const { services } = t;
        return (<Select selectionType="single" services={services} onHide={() => { }}>
                    <DeprecatedDisabledSingleSelectItem services={services} parentFileName="disabled_single_select_item_examples.tsx">
                        Option item
                    </DeprecatedDisabledSingleSelectItem>
                </Select>);
    });
});
