import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { AiFillIcon } from "asana/web/ui/icons/ai_fill_icon";
import { ChevronRightIcon } from "asana/web/ui/icons/icons";
import { PremiumSmallIcon } from "asana/web/ui/icons/premium_small_icon";
import type { MenuItemProps } from "asana/web/ui/menus/menu_item/menu_item";
import { DeprecatedThemeableItemBackgroundStructure } from "asana/web/ui/menus/presentation/deprecated_themeable_item_background_structure";
import { DeprecatedLabelDescriptionItemStructure } from "asana/web/ui/menus/structure/deprecated_label_description_item_structure";
import { DeprecatedLeftIconItemStructure } from "asana/web/ui/menus/structure/deprecated_left_icon_item_structure";
import { DeprecatedRightIconItemStructure } from "asana/web/ui/menus/structure/deprecated_right_icon_item_structure";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({ name: "DeprecatedRightIconItemStructure", category: "Sol menus" }, s => s.install(uiServiceSet), t => {
    const CustomMenuItem = (props: Partial<React.PropsWithChildren<MenuItemProps>>) => {
        const { children } = props;
        return (<div style={{ maxWidth: "200px" }}>
                    <DeprecatedThemeableItemBackgroundStructure services={t.services}>
                        {children}
                    </DeprecatedThemeableItemBackgroundStructure>
                </div>);
    };
    example("with text and an icon", () => {
        return (<CustomMenuItem>
                    <DeprecatedRightIconItemStructure icon={<ChevronRightIcon />} isHighlighted={false}>
                        Ahoy submenu
                    </DeprecatedRightIconItemStructure>
                </CustomMenuItem>);
    });
    example("nested with DeprecatedLeftIconItemStructure", () => {
        return (<CustomMenuItem leftIcon={<ChevronRightIcon />}>
                    <DeprecatedRightIconItemStructure icon={<ChevronRightIcon />} isHighlighted={false}>
                        <DeprecatedLeftIconItemStructure icon={<PremiumSmallIcon />}>
                            Ahoy submenu
                        </DeprecatedLeftIconItemStructure>
                    </DeprecatedRightIconItemStructure>
                </CustomMenuItem>);
    });
    example("nested with DeprecatedLabelDescriptionItemStructure", () => {
        return (<CustomMenuItem>
                    <DeprecatedRightIconItemStructure icon={<PremiumSmallIcon />} isHighlighted={false}>
                        <DeprecatedLabelDescriptionItemStructure description="6 members">
                            Design Systems
                        </DeprecatedLabelDescriptionItemStructure>
                    </DeprecatedRightIconItemStructure>
                </CustomMenuItem>);
    });
    example("nested with DeprecatedLabelDescriptionItemStructure top aligned", () => {
        return (<CustomMenuItem>
                    <DeprecatedRightIconItemStructure icon={<AiFillIcon />} align="top" isHighlighted={false}>
                        <DeprecatedLabelDescriptionItemStructure description="Summarize the entire task including comments">
                            Summarize task
                        </DeprecatedLabelDescriptionItemStructure>
                    </DeprecatedRightIconItemStructure>
                </CustomMenuItem>);
    });
});
