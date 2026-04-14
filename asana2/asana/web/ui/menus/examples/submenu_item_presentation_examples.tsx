import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { FilterIcon } from "asana/web/ui/icons/filter_icon";
import { SubmenuItemPresentation } from "asana/web/ui/menus/presentation/submenu_item_presentation";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "SubmenuItemPresentation",
    category: "Sol menus",
}, s => s.install(uiServiceSet), t => {
    example("default", () => {
        return (<SubmenuItemPresentation services={t.services}>
                    Submenu item
                </SubmenuItemPresentation>);
    });
    example("with icon", () => {
        return (<SubmenuItemPresentation services={t.services} leftIcon={<FilterIcon />}>
                    Submenu item
                </SubmenuItemPresentation>);
    });
    example("highlighted", () => {
        return (<SubmenuItemPresentation services={t.services}>
                    Submenu item
                </SubmenuItemPresentation>);
    });
    example("highlighted, with icon", () => {
        return (<SubmenuItemPresentation services={t.services} leftIcon={<FilterIcon />}>
                    Submenu item
                </SubmenuItemPresentation>);
    });
    example("disabled, with icon", () => {
        return (<SubmenuItemPresentation services={t.services} leftIcon={<FilterIcon />} isDisabled>
                    Submenu item
                </SubmenuItemPresentation>);
    });
    example("with icon and description", () => {
        return (<SubmenuItemPresentation services={t.services} leftIcon={<FilterIcon />} description="Lorem ipsum dolor sit amet, consectetur adipiscing elit">
                    Submenu item
                </SubmenuItemPresentation>);
    });
});
