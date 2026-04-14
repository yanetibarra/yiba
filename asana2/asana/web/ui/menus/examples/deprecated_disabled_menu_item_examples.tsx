import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { BlockingIcon } from "asana/web/ui/icons/blocking_icon";
import { Menu } from "asana/web/ui/menus/menu/menu";
import { DeprecatedDisabledMenuItem } from "asana/web/ui/menus/menu_item/deprecated_disabled_menu_item";
import { DeprecatedLabelDescriptionItemStructure } from "asana/web/ui/menus/structure/deprecated_label_description_item_structure";
import { DeprecatedLeftIconItemStructure } from "asana/web/ui/menus/structure/deprecated_left_icon_item_structure";
import { Typography } from "asana/web/ui/typography/typography";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "DeprecatedDisabledMenuItem",
    category: "Sol menus",
}, s => s.install(uiServiceSet), t => {
    example("default", () => {
        return (<Menu onHide={() => { }} services={t.services}>
                    <DeprecatedDisabledMenuItem services={t.services} parentFileName="disabled_menu_item_examples.tsx">
                        Menu item
                    </DeprecatedDisabledMenuItem>
                </Menu>);
    });
    example("composed with description", () => {
        return (<Menu onHide={() => { }} services={t.services}>
                    <DeprecatedDisabledMenuItem services={t.services} parentFileName="disabled_menu_item_examples.tsx">
                        <DeprecatedLabelDescriptionItemStructure description={<Typography color="disabled">
                                    Reason why menu item is disabled
                                </Typography>}>
                            Menu item
                        </DeprecatedLabelDescriptionItemStructure>
                    </DeprecatedDisabledMenuItem>
                </Menu>);
    });
    example("with icon", () => {
        return (<Menu onHide={() => { }} services={t.services}>
                    <DeprecatedDisabledMenuItem services={t.services} parentFileName="disabled_menu_item_examples.tsx">
                        <DeprecatedLeftIconItemStructure icon={<BlockingIcon />}>
                            Menu item
                        </DeprecatedLeftIconItemStructure>
                    </DeprecatedDisabledMenuItem>
                </Menu>);
    });
});
