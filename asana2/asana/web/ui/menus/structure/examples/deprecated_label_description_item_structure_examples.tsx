import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { RocketIcon } from "asana/web/ui/icons/icons";
import type { MenuItemProps } from "asana/web/ui/menus/menu_item/menu_item";
import { DeprecatedThemeableItemBackgroundStructure } from "asana/web/ui/menus/presentation/deprecated_themeable_item_background_structure";
import { DeprecatedLabelDescriptionItemStructure } from "asana/web/ui/menus/structure/deprecated_label_description_item_structure";
import { DeprecatedLeftIconItemStructure } from "asana/web/ui/menus/structure/deprecated_left_icon_item_structure";
import { DeprecatedSelectItemStructure } from "asana/web/ui/menus/structure/deprecated_select_item_structure";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "DeprecatedLabelDescriptionItemStructure",
    category: "Sol menus",
}, s => s.install(uiServiceSet), t => {
    const CustomMenuItem = (props: Partial<React.PropsWithChildren<MenuItemProps>>) => {
        const { children } = props;
        return (<DeprecatedThemeableItemBackgroundStructure services={t.services}>
                    {children}
                </DeprecatedThemeableItemBackgroundStructure>);
    };
    example("DeprecatedLabelDescriptionItemStructure", () => {
        return (<CustomMenuItem>
                    <DeprecatedLabelDescriptionItemStructure description="6 members">
                        Design Systems
                    </DeprecatedLabelDescriptionItemStructure>
                </CustomMenuItem>);
    });
    example("DeprecatedLabelDescriptionItemStructure with structure nested inside", () => {
        return (<CustomMenuItem>
                    <DeprecatedLabelDescriptionItemStructure description="6 members">
                        <DeprecatedLeftIconItemStructure icon={<RocketIcon />}>
                            Design Systems
                        </DeprecatedLeftIconItemStructure>
                    </DeprecatedLabelDescriptionItemStructure>
                </CustomMenuItem>);
    });
    example("DeprecatedLabelDescriptionItemStructure nested inside another structure", () => {
        return (<CustomMenuItem>
                    <DeprecatedSelectItemStructure isSelected services={t.services}>
                        <DeprecatedLabelDescriptionItemStructure description="6 members">
                            <DeprecatedLeftIconItemStructure icon={<RocketIcon />}>
                                Design Systems
                            </DeprecatedLeftIconItemStructure>
                        </DeprecatedLabelDescriptionItemStructure>
                    </DeprecatedSelectItemStructure>
                </CustomMenuItem>);
    });
});
