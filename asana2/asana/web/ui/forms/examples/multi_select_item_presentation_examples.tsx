import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { MultiSelectItemPresentation } from "asana/web/ui/forms/selects/presentation/multi_select_item_presentation";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "MultiSelectItemPresentation",
    category: "Sol forms - selects",
}, s => s.install(uiServiceSet), t => {
    example("unchecked multi-select item", () => {
        return (<MultiSelectItemPresentation services={t.services} isChecked={false}>
                    Menu item
                </MultiSelectItemPresentation>);
    });
    example("checked multi-select item", () => {
        return (<MultiSelectItemPresentation services={t.services} isChecked>
                    Menu item
                </MultiSelectItemPresentation>);
    });
    example("unchecked multi-select item with description", () => {
        return (<MultiSelectItemPresentation services={t.services} isChecked={false} description="Label">
                    Menu item
                </MultiSelectItemPresentation>);
    });
    example("checked multi-select item with description", () => {
        return (<MultiSelectItemPresentation services={t.services} isChecked description="Label">
                    Menu item
                </MultiSelectItemPresentation>);
    });
    example("unchecked, disabled multi-select item", () => {
        return (<MultiSelectItemPresentation services={t.services} isChecked={false} isDisabled>
                    Menu item
                </MultiSelectItemPresentation>);
    });
    example("checked, disabled multi-select item", () => {
        return (<MultiSelectItemPresentation services={t.services} isChecked isDisabled>
                    Menu item
                </MultiSelectItemPresentation>);
    });
});
