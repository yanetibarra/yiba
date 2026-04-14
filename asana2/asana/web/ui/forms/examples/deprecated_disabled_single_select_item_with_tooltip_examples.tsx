import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { Select } from "asana/web/ui/forms/selects/select/select";
import { DeprecatedDisabledSingleSelectItemWithTooltip } from "asana/web/ui/forms/selects/select_item/deprecated_disabled_single_select_item_with_tooltip";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "DeprecatedDisabledSingleSelectItemWithTooltip",
    category: "Sol forms - selects",
}, s => s.install(uiServiceSet), t => {
    example("disabled single select item with tooltip that is selected", () => {
        return (<Select selectionType="single" services={t.services} onHide={() => { }}>
                    <DeprecatedDisabledSingleSelectItemWithTooltip services={t.services} disabledReason="This item is disabled and selected." isSelected parentFileName="disabled_single_select_item_with_tooltip_examples.tsx">
                        Option item
                    </DeprecatedDisabledSingleSelectItemWithTooltip>
                </Select>);
    });
    example("disabled single select item with tooltip that is not selected", () => {
        return (<Select selectionType="single" services={t.services} onHide={() => { }}>
                    <DeprecatedDisabledSingleSelectItemWithTooltip services={t.services} disabledReason="This is unable to be selected!" parentFileName="disabled_single_select_item_with_tooltip_examples.tsx">
                        Option item
                    </DeprecatedDisabledSingleSelectItemWithTooltip>
                </Select>);
    });
    example("disabled single select item with lengthy tooltip", () => {
        return (<Select selectionType="single" services={t.services} onHide={() => { }}>
                    <DeprecatedDisabledSingleSelectItemWithTooltip services={t.services} disabledReason="This is unable to be selected, but with a long tooltip message that might go on for a couple lines: one two three four five six seven eight nine ten eleven twelve." parentFileName="disabled_single_select_item_with_tooltip_examples.tsx">
                        Option item
                    </DeprecatedDisabledSingleSelectItemWithTooltip>
                </Select>);
    });
});
