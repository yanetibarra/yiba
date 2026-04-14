import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { SingleSelectItemPresentation } from "asana/web/ui/forms/selects/presentation/single_select_item_presentation";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "SingleSelectItemPresentation",
    category: "Sol forms - selects",
}, s => s.install(uiServiceSet), t => {
    example("unchecked single select item", () => {
        return (<SingleSelectItemPresentation isSelected={false} services={t.services}>
                    Asana
                </SingleSelectItemPresentation>);
    });
    example("checked single select item", () => {
        return (<SingleSelectItemPresentation isSelected services={t.services}>
                    Asana
                </SingleSelectItemPresentation>);
    });
    example("unchecked single select item with description", () => {
        return (<SingleSelectItemPresentation isSelected={false} services={t.services} description="Recommended">
                    Asana
                </SingleSelectItemPresentation>);
    });
    example("checked single select item with description", () => {
        return (<SingleSelectItemPresentation isSelected services={t.services} description="Recommended">
                    Asana
                </SingleSelectItemPresentation>);
    });
    example("unchecked, disbled single select item", () => {
        return (<SingleSelectItemPresentation isSelected={false} services={t.services} isDisabled>
                    Asana
                </SingleSelectItemPresentation>);
    });
    example("checked, disabled single select item", () => {
        return (<SingleSelectItemPresentation isSelected services={t.services} isDisabled>
                    Asana
                </SingleSelectItemPresentation>);
    });
});
