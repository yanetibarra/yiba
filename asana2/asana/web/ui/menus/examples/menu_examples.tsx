import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { LinkIcon } from "asana/web/ui/icons/link_icon";
import { PencilIcon } from "asana/web/ui/icons/pencil_icon";
import { TrashIcon } from "asana/web/ui/icons/trash_icon";
import { Menu } from "asana/web/ui/menus/menu/menu";
import { DangerMenuItem } from "asana/web/ui/menus/menu_item/danger_menu_item";
import { LinkMenuItem } from "asana/web/ui/menus/menu_item/link_menu_item";
import { MenuItem } from "asana/web/ui/menus/menu_item/menu_item";
import { MenuHeader } from "asana/web/ui/menus/util/menu_header";
import { MenuSeparator } from "asana/web/ui/menus/util/menu_separator";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Lists from "luna/web/tsutil/lists";
examplesSuite({
    name: "Menu",
    category: "Sol menus",
}, s => s.install(uiServiceSet), t => {
    example("menu with menu header", () => {
        const { services } = t;
        const menuHeaderId = "someMenuHeader";
        return (<Menu onHide={() => { }} focusOnMount={false} services={services}>
                    <MenuHeader id={menuHeaderId} label="Create project" services={services}/>
                    <MenuItem aria-describedby={menuHeaderId} onItemSelect={() => { }} leftIcon={<PencilIcon />} services={services} parentFileName="menu_examples.tsx">
                        Edit project details
                    </MenuItem>
                    <MenuItem aria-describedby={menuHeaderId} onItemSelect={() => { }} leftIcon={<LinkIcon />} services={services} parentFileName="menu_examples.tsx">
                        Copy project link
                    </MenuItem>
                    <MenuSeparator />
                    <LinkMenuItem href="https://www.google.com/" openInNewWindow services={services} parentFileName="menu_examples.tsx">
                        Go somewhere else
                    </LinkMenuItem>
                    <MenuSeparator />
                    <MenuItem services={services} parentFileName="menu_examples.tsx">
                        Archive
                    </MenuItem>
                    <DangerMenuItem onItemSelect={() => { }} leftIcon={<TrashIcon />} services={services} parentFileName="menu_examples.tsx">
                        Delete project
                    </DangerMenuItem>
                </Menu>);
    });
    example("menu with max-width", () => {
        const { services } = t;
        return (<Menu onHide={() => { }} focusOnMount={false} services={services} className="MenuExamples-menu--withMaxWidth">
                    <MenuItem onItemSelect={() => { }} leftIcon={<PencilIcon />} services={services} parentFileName="menu_examples.tsx">
                        Edit project details
                    </MenuItem>
                    <MenuItem onItemSelect={() => { }} leftIcon={<LinkIcon />} rightIcon={<LinkIcon />} services={services} parentFileName="menu_examples.tsx">
                        Copy project link lorem ipsum dolor sit amet lorem ipsum
                    </MenuItem>
                    <MenuItem services={services} parentFileName="menu_examples.tsx">
                        Archive lorem ipsum dolor sit amet lorem ipsum
                    </MenuItem>
                    <DangerMenuItem onItemSelect={() => { }} leftIcon={<TrashIcon />} rightIcon={<TrashIcon />} description="With a description" services={services} parentFileName="menu_examples.tsx">
                        Delete project link lorem ipsum dolor sit amet lorem ipsum
                    </DangerMenuItem>
                </Menu>);
    });
    example("menu max-height is set to 15 items by default", () => {
        const { services } = t;
        return (<Menu onHide={() => { }} focusOnMount={false} services={services}>
                    {...Lists.range(16).map(idx => (<MenuItem key={idx} onItemSelect={() => { }} services={services} parentFileName="menu_examples.tsx">
                            {`Item ${idx + 1}`}
                        </MenuItem>))}
                </Menu>);
    });
});
