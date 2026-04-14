import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import type { MenuItemProps } from "asana/web/ui/menus/menu_item/menu_item";
import { DeprecatedThemeableItemBackgroundStructure } from "asana/web/ui/menus/presentation/deprecated_themeable_item_background_structure";
import { DeprecatedRightIconItemStructure } from "asana/web/ui/menus/structure/deprecated_right_icon_item_structure";
import { DeprecatedSelectItemStructure } from "asana/web/ui/menus/structure/deprecated_select_item_structure";
import { KeyboardShortcutLabel } from "asana/web/ui/shortcuts/keyboard_shortcut_label";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({ name: "DeprecatedSelectItemStructure", category: "Sol menus" }, s => s.install(uiServiceSet), t => {
    const CustomMenuItem = (props: Partial<React.PropsWithChildren<MenuItemProps>> & {
        isSelected: boolean;
    }) => {
        const { isSelected, children } = props;
        return (<DeprecatedThemeableItemBackgroundStructure services={t.services}>
                    <DeprecatedSelectItemStructure isSelected={isSelected} services={t.services}>
                        {children}
                    </DeprecatedSelectItemStructure>
                </DeprecatedThemeableItemBackgroundStructure>);
    };
    example("DeprecatedSelectItemStructure", () => {
        return <CustomMenuItem isSelected>Add tags</CustomMenuItem>;
    });
    example("DeprecatedSelectItemStructure nested", () => {
        return (<CustomMenuItem isSelected>
                    <DeprecatedRightIconItemStructure icon={<KeyboardShortcutLabel shortcutKey="T" services={t.services}/>}>
                        Add tags
                    </DeprecatedRightIconItemStructure>
                </CustomMenuItem>);
    });
    example("DeprecatedSelectItemStructure disabled nested", () => {
        return (<CustomMenuItem isSelected={false}>
                    <DeprecatedRightIconItemStructure icon={<KeyboardShortcutLabel shortcutKey="T" services={t.services}/>}>
                        Add tags
                    </DeprecatedRightIconItemStructure>
                </CustomMenuItem>);
    });
});
