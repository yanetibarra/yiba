import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { SwitchPresentation } from "asana/web/ui/forms/switch/switch_presentation";
import { AiFillIcon } from "asana/web/ui/icons/ai_fill_icon";
import { LinkIcon } from "asana/web/ui/icons/link_icon";
import { LinkMiniIcon } from "asana/web/ui/icons/mini_icons";
import type { MenuItemProps } from "asana/web/ui/menus/menu_item/menu_item";
import { DeprecatedThemeableItemBackgroundStructure } from "asana/web/ui/menus/presentation/deprecated_themeable_item_background_structure";
import { DeprecatedLabelDescriptionItemStructure } from "asana/web/ui/menus/structure/deprecated_label_description_item_structure";
import { DeprecatedLeftIconItemStructure } from "asana/web/ui/menus/structure/deprecated_left_icon_item_structure";
import { DeprecatedRightIconItemStructure } from "asana/web/ui/menus/structure/deprecated_right_icon_item_structure";
import { KeyboardShortcutLabel } from "asana/web/ui/shortcuts/keyboard_shortcut_label";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "DeprecatedLeftIconItemStructure",
    category: "Sol menus",
}, s => s.install(uiServiceSet), t => {
    const CustomMenuItem = (props: Partial<React.PropsWithChildren<MenuItemProps>>) => {
        const { children } = props;
        return (<div style={{ maxWidth: "200px" }}>
                    <DeprecatedThemeableItemBackgroundStructure services={t.services}>
                        {children}
                    </DeprecatedThemeableItemBackgroundStructure>
                </div>);
    };
    example("with text and an icon", () => {
        return (<CustomMenuItem leftIcon={<LinkIcon />}>
                    <DeprecatedLeftIconItemStructure icon={<LinkIcon />} isHighlighted={false}>
                        Add tags
                    </DeprecatedLeftIconItemStructure>
                </CustomMenuItem>);
    });
    example("nested with DeprecatedLabelDescriptionItemStructure", () => {
        return (<CustomMenuItem leftIcon={<LinkIcon />}>
                    <DeprecatedLeftIconItemStructure icon={<LinkIcon />} isHighlighted={false}>
                        <DeprecatedLabelDescriptionItemStructure description="6 members">
                            Design Systems
                        </DeprecatedLabelDescriptionItemStructure>
                    </DeprecatedLeftIconItemStructure>
                </CustomMenuItem>);
    });
    example("nested with DeprecatedLabelDescriptionItemStructure top aligned", () => {
        return (<CustomMenuItem leftIcon={<LinkIcon />}>
                    <DeprecatedLeftIconItemStructure icon={<AiFillIcon />} align="top" isHighlighted={false}>
                        <DeprecatedLabelDescriptionItemStructure description="Summarize the entire task including comments">
                            Summarize task
                        </DeprecatedLabelDescriptionItemStructure>
                    </DeprecatedLeftIconItemStructure>
                </CustomMenuItem>);
    });
    suite("Nested with DeprecatedRightIconItemStructure", () => {
        example("with KeyboardShortcutLabel", () => {
            return (<CustomMenuItem leftIcon={<LinkIcon />}>
                        <DeprecatedLeftIconItemStructure icon={<LinkIcon />} isHighlighted={false}>
                            <DeprecatedRightIconItemStructure icon={<KeyboardShortcutLabel shortcutKey="T" services={t.services}/>}>
                                Add tags
                            </DeprecatedRightIconItemStructure>
                        </DeprecatedLeftIconItemStructure>
                    </CustomMenuItem>);
        });
        example("with a Switch", () => {
            return (<CustomMenuItem leftIcon={<LinkIcon />}>
                        <DeprecatedLeftIconItemStructure icon={<LinkIcon />} isHighlighted={false}>
                            <DeprecatedRightIconItemStructure icon={<SwitchPresentation isSelected size="small"/>}>
                                Add tags
                            </DeprecatedRightIconItemStructure>
                        </DeprecatedLeftIconItemStructure>
                    </CustomMenuItem>);
        });
        example("with a disabled Switch", () => {
            return (<CustomMenuItem leftIcon={<LinkIcon />}>
                        <DeprecatedLeftIconItemStructure icon={<LinkIcon />} isHighlighted={false}>
                            <DeprecatedRightIconItemStructure icon={<SwitchPresentation isSelected={false} size="small"/>}>
                                Add tags
                            </DeprecatedRightIconItemStructure>
                        </DeprecatedLeftIconItemStructure>
                    </CustomMenuItem>);
        });
        example("with a miniIcon Switch", () => {
            return (<CustomMenuItem leftIcon={<LinkIcon />}>
                        <DeprecatedLeftIconItemStructure icon={<LinkMiniIcon />} isHighlighted={false}>
                            <DeprecatedRightIconItemStructure icon={<SwitchPresentation isSelected size="small"/>}>
                                Add tags
                            </DeprecatedRightIconItemStructure>
                        </DeprecatedLeftIconItemStructure>
                    </CustomMenuItem>);
        });
        example("with a truncated long label", () => {
            return (<CustomMenuItem leftIcon={<LinkIcon />}>
                        <DeprecatedLeftIconItemStructure icon={<LinkIcon />} isHighlighted={false}>
                            <DeprecatedRightIconItemStructure icon={<SwitchPresentation isSelected size="small"/>}>
                                This is a long label that should be truncated
                            </DeprecatedRightIconItemStructure>
                        </DeprecatedLeftIconItemStructure>
                    </CustomMenuItem>);
        });
    });
});
