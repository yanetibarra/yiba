import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { TemplateIcon } from "asana/web/ui/icons/template_icon";
import { Menu } from "asana/web/ui/menus/menu/menu";
import { PremiumIconMenuItem } from "asana/web/ui/menus/menu_item/premium_icon_menu_item";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "PremiumIconMenuItem",
    category: "Sol menus",
}, s => s.install(uiServiceSet), t => {
    example("default", () => {
        const { services } = t;
        return (<Menu services={services} onHide={() => { }} focusOnMount={false}>
                    <PremiumIconMenuItem onItemSelect={() => { }} services={t.services} parentFileName="premium_icon_menu_item_examples.tsx">
                        Fancy action
                    </PremiumIconMenuItem>
                </Menu>);
    });
    example("with icon", () => {
        const { services } = t;
        return (<Menu services={services} onHide={() => { }} focusOnMount={false}>
                    <PremiumIconMenuItem leftIcon={<TemplateIcon />} onItemSelect={() => { }} services={t.services} parentFileName="premium_icon_menu_item_examples.tsx">
                        Fancy action
                    </PremiumIconMenuItem>
                </Menu>);
    });
    example("with description", () => {
        const { services } = t;
        return (<Menu services={services} onHide={() => { }} focusOnMount={false}>
                    <PremiumIconMenuItem description="I'm so fancy" onItemSelect={() => { }} services={t.services} parentFileName="premium_icon_menu_item_examples.tsx">
                        Fancy action
                    </PremiumIconMenuItem>
                </Menu>);
    });
    example("disabled", () => {
        const { services } = t;
        return (<Menu services={services} onHide={() => { }} focusOnMount={false}>
                    <PremiumIconMenuItem leftIcon={<TemplateIcon />} description="I'm so fancy" isDisabled onItemSelect={() => { }} services={t.services} parentFileName="premium_icon_menu_item_examples.tsx">
                        Fancy action
                    </PremiumIconMenuItem>
                </Menu>);
    });
});
