import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { LoadingPlaceholderMenuItem } from "asana/web/ui/menus/menu_item/loading_placeholder_menu_item";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "LoadingPlaceholderMenuItem",
    category: "Sol menus",
}, s => s.install(uiServiceSet), t => {
    example("renders", () => {
        return <LoadingPlaceholderMenuItem services={t.services}/>;
    });
});
