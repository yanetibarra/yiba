import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { TrashIcon } from "asana/web/ui/icons/trash_icon";
import { MenuItemDangerPresentation } from "asana/web/ui/menus/presentation/menu_item_danger_presentation";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "MenuItemDangerPresentation",
    category: "Sol menus",
}, s => s.install(uiServiceSet), t => {
    example("basic danger menu item", () => {
        return (<MenuItemDangerPresentation services={t.services}>
                    I'm a menu item
                </MenuItemDangerPresentation>);
    });
    example("danger menu item with customized className", () => {
        return (<MenuItemDangerPresentation className="DangerMenuItemPresentation-theBestClass" services={t.services}>
                    I have a cool class
                </MenuItemDangerPresentation>);
    });
    example("danger menu item with customized icon", () => {
        return (<MenuItemDangerPresentation leftIcon={<TrashIcon />} services={t.services}>
                    Delete permanently
                </MenuItemDangerPresentation>);
    });
    example("danger menu item multi line with icon aligned at center", () => {
        return (<MenuItemDangerPresentation leftIcon={<TrashIcon />} description="A long description to show multiline" align="center" services={t.services}>
                    Delete permanently
                </MenuItemDangerPresentation>);
    });
    example("danger menu item multi line with icon aligned at top", () => {
        return (<MenuItemDangerPresentation leftIcon={<TrashIcon />} description="A long description to show multiline" services={t.services}>
                    Delete permanently
                </MenuItemDangerPresentation>);
    });
    example("danger menu item with aria-describedby", () => {
        return (<MenuItemDangerPresentation aria-describedby="some-menu-header-1234" services={t.services}>
                    I have an aria-describedby
                </MenuItemDangerPresentation>);
    });
    example("danger menu item that is disabled", () => {
        return (<MenuItemDangerPresentation services={t.services} isDisabled>
                    I am unavailable
                </MenuItemDangerPresentation>);
    });
    example("disabled danger menu item with customized icon", () => {
        return (<MenuItemDangerPresentation leftIcon={<TrashIcon />} services={t.services} isDisabled>
                    Delete permanently
                </MenuItemDangerPresentation>);
    });
});
