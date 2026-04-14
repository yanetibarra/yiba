import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { LinkIcon } from "asana/web/ui/icons/link_icon";
import { PencilIcon } from "asana/web/ui/icons/pencil_icon";
import { TrashIcon } from "asana/web/ui/icons/trash_icon";
import { MenuItemDangerPresentation } from "asana/web/ui/menus/presentation/menu_item_danger_presentation";
import { MenuItemPresentation } from "asana/web/ui/menus/presentation/menu_item_presentation";
import { MenuPresentation } from "asana/web/ui/menus/presentation/menu_presentation";
import { MenuHeader } from "asana/web/ui/menus/util/menu_header";
import { MenuSeparator } from "asana/web/ui/menus/util/menu_separator";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Lists from "luna/web/tsutil/lists";
import React from "react";
examplesSuite({
    name: "MenuPresentation",
    category: "Sol menus",
}, s => s.install(uiServiceSet), t => {
    example("menu with menu header", () => {
        const { services } = t;
        const menuHeaderId = "someMenuHeader";
        return (<MenuPresentation services={services}>
                    <MenuHeader id={menuHeaderId} label="Create project" services={services}/>
                    <MenuItemPresentation aria-describedby={menuHeaderId} leftIcon={<PencilIcon />} services={services}>
                        Edit project details
                    </MenuItemPresentation>
                    <MenuItemPresentation aria-describedby={menuHeaderId} leftIcon={<LinkIcon />} services={services}>
                        Copy project link
                    </MenuItemPresentation>
                    <MenuSeparator />
                    <MenuItemPresentation services={services}>Archive</MenuItemPresentation>
                    <MenuItemDangerPresentation leftIcon={<TrashIcon />} services={services}>
                        Delete project
                    </MenuItemDangerPresentation>
                </MenuPresentation>);
    });
    example("menu max-height is set to 15 items by default", () => {
        const { services } = t;
        return (<MenuPresentation services={services}>
                    {Lists.range(16).map(idx => (<MenuItemPresentation key={idx} services={services}>{`Item ${idx + 1}`}</MenuItemPresentation>))}
                </MenuPresentation>);
    });
});
