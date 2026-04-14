import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { LinkIcon } from "asana/web/ui/icons/link_icon";
import { PencilIcon } from "asana/web/ui/icons/pencil_icon";
import { TrashIcon } from "asana/web/ui/icons/trash_icon";
import { Menu } from "asana/web/ui/menus/menu/menu";
import { DangerMenuItem } from "asana/web/ui/menus/menu_item/danger_menu_item";
import { MenuItem } from "asana/web/ui/menus/menu_item/menu_item";
import { MenuHeader } from "asana/web/ui/menus/util/menu_header";
import * as UniqueId from "asana/web/ui/util/unique_id";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "MenuHeader",
    category: "Sol menus",
}, s => s.install(uiServiceSet), t => {
    example("menu with menu header", () => {
        const WrapperComponent = () => {
            const menuHeaderId = UniqueId.useUniqueId();
            return (<Menu onHide={() => { }} focusOnMount={false} services={t.services}>
                        <MenuHeader id={menuHeaderId} label="Create project" services={t.services}/>
                        <MenuItem aria-describedby={menuHeaderId} onItemSelect={() => { }} leftIcon={<PencilIcon />} services={t.services} parentFileName="menu_header_examples.tsx">
                            Edit project details
                        </MenuItem>
                        <MenuItem aria-describedby={menuHeaderId} onItemSelect={() => { }} leftIcon={<LinkIcon />} services={t.services} parentFileName="menu_header_examples.tsx">
                            Copy project link
                        </MenuItem>
                        <DangerMenuItem aria-describedby={menuHeaderId} onItemSelect={() => { }} leftIcon={<TrashIcon />} services={t.services} parentFileName="menu_header_examples.tsx">
                            Delete project
                        </DangerMenuItem>
                    </Menu>);
        };
        return <WrapperComponent />;
    });
});
