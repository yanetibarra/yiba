import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { TrashIcon } from "asana/web/ui/icons/trash_icon";
import { Menu } from "asana/web/ui/menus/menu/menu";
import { DangerMenuItem } from "asana/web/ui/menus/menu_item/danger_menu_item";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "DangerMenuItem",
    category: "Sol menus",
}, s => s.install(uiServiceSet), t => {
    example("basic danger menu item", () => {
        const { services } = t;
        return (<Menu services={services} onHide={() => { }} focusOnMount={false}>
                    <DangerMenuItem services={services} parentFileName="danger_menu_item_examples.tsx">
                        I'm a menu item
                    </DangerMenuItem>
                </Menu>);
    });
    example("danger menu item with customized className", () => {
        const { services } = t;
        return (<Menu services={services} onHide={() => { }} focusOnMount={false}>
                    <DangerMenuItem className="DangerMenuItem-theBestClass" services={services} parentFileName="danger_menu_item_examples.tsx">
                        I have a cool class
                    </DangerMenuItem>
                </Menu>);
    });
    example("danger menu item with an icon on the left", () => {
        const { services } = t;
        return (<Menu services={services} onHide={() => { }} focusOnMount={false}>
                    <DangerMenuItem leftIcon={<TrashIcon />} services={services} parentFileName="danger_menu_item_examples.tsx">
                        Delete permanently
                    </DangerMenuItem>
                </Menu>);
    });
    example("danger menu item with rightIcon", () => {
        const { services } = t;
        return (<Menu services={services} onHide={() => { }} focusOnMount={false}>
                    <DangerMenuItem rightIcon={<TrashIcon />} services={services} parentFileName="danger_menu_item_examples.tsx">
                        Delete permanently
                    </DangerMenuItem>
                </Menu>);
    });
    example("danger menu item with description and icon", () => {
        const { services } = t;
        return (<Menu services={services} onHide={() => { }} focusOnMount={false}>
                    <DangerMenuItem leftIcon={<TrashIcon />} description="A long description to show multiline" services={services} parentFileName="danger_menu_item_examples.tsx">
                        Delete permanently
                    </DangerMenuItem>
                </Menu>);
    });
    example("danger menu item with aria-describedby", () => {
        const { services } = t;
        return (<Menu services={services} onHide={() => { }} focusOnMount={false}>
                    <DangerMenuItem aria-describedby="some-menu-header-1234" services={services} parentFileName="danger_menu_item_examples.tsx">
                        I have an aria-describedby
                    </DangerMenuItem>
                </Menu>);
    });
    example("danger menu item that is disabled", () => {
        const { services } = t;
        return (<Menu services={services} onHide={() => { }} focusOnMount={false}>
                    <DangerMenuItem leftIcon={<TrashIcon />} description="A long description to show multiline" isDisabled services={services} parentFileName="danger_menu_item_examples.tsx">
                        Delete permanently
                    </DangerMenuItem>
                </Menu>);
    });
});
