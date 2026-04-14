import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { Menu } from "asana/web/ui/menus/menu/menu";
import { MenuItem } from "asana/web/ui/menus/menu_item/menu_item";
import { MenuSeparator } from "asana/web/ui/menus/util/menu_separator";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "MenuSeparator",
    category: "Sol menus",
}, s => s.install(uiServiceSet), t => {
    example("menu with menu separators", () => {
        return (<Menu onHide={() => { }} focusOnMount={false} services={t.services}>
                    <MenuItem services={t.services} parentFileName="menu_separator_examples.tsx">
                        I'm all alone
                    </MenuItem>
                    <MenuSeparator />
                    <MenuItem services={t.services} parentFileName="menu_separator_examples.tsx">
                        I have a friend
                    </MenuItem>
                    <MenuItem services={t.services} parentFileName="menu_separator_examples.tsx">
                        I am the friend
                    </MenuItem>
                    <MenuSeparator className="MenuSeparatorExamples-test"/>
                    <MenuItem services={t.services} parentFileName="menu_separator_examples.tsx">
                        I am also separated
                    </MenuItem>
                </Menu>);
    });
});
