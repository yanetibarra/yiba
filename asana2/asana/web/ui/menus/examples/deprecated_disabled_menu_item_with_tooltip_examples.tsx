import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import type { ButtonElement } from "asana/web/ui/buttons/interfaces/button_prop_types";
import { SecondaryButton } from "asana/web/ui/buttons/secondary_button";
import { BlockingIcon } from "asana/web/ui/icons/blocking_icon";
import { Side } from "asana/web/ui/layer_core/inaccessible_hover_anchor";
import { Menu } from "asana/web/ui/menus/menu/menu";
import { Submenu } from "asana/web/ui/menus/menu/submenu";
import { DeprecatedDisabledMenuItemWithTooltip } from "asana/web/ui/menus/menu_item/deprecated_disabled_menu_item_with_tooltip";
import { SubmenuItem } from "asana/web/ui/menus/menu_item/submenu_item";
import { DeprecatedLeftIconItemStructure } from "asana/web/ui/menus/structure/deprecated_left_icon_item_structure";
import { MenuAnchor } from "asana/web/ui/menus/util/menu_anchor";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "DeprecatedDisabledMenuItemWithTooltip",
    category: "Sol menus",
}, s => s.install(uiServiceSet), t => {
    example("default", () => {
        return (<Menu onHide={() => { }} services={t.services}>
                    <DeprecatedDisabledMenuItemWithTooltip disabledReason="Reason why menu item is disabled. There should be a way to surface this information without a tooltip, especially if it's very important. Use disabled menu items as a last resort." services={t.services} parentFileName="disabled_menu_item_with_tooltip_examples.tsx">
                        <DeprecatedLeftIconItemStructure>Menu item</DeprecatedLeftIconItemStructure>
                    </DeprecatedDisabledMenuItemWithTooltip>
                </Menu>);
    });
    example("with icon", () => {
        return (<Menu onHide={() => { }} services={t.services}>
                    <DeprecatedDisabledMenuItemWithTooltip disabledReason="Reason why menu item is disabled. There should be a way to surface this information without a tooltip, especially if it's very important. Use disabled menu items as a last resort." services={t.services} parentFileName="disabled_menu_item_with_tooltip_examples.tsx">
                        <DeprecatedLeftIconItemStructure icon={<BlockingIcon />}>
                            Menu item
                        </DeprecatedLeftIconItemStructure>
                    </DeprecatedDisabledMenuItemWithTooltip>
                </Menu>);
    });
    example("within menu", () => {
        const ref = React.useRef<ButtonElement>(null);
        return (<MenuAnchor renderButton={buttonProps => (<SecondaryButton {...buttonProps} services={t.services} ref={ref}>
                            Open Me
                        </SecondaryButton>)} renderMenu={menuProps => (<Menu {...menuProps} services={t.services}>
                            <DeprecatedDisabledMenuItemWithTooltip disabledReason="Reason why menu item is disabled. There should be a way to surface this information without a tooltip, especially if it's very important. Use disabled menu items as a last resort." services={t.services} parentFileName="disabled_menu_item_with_tooltip_examples.tsx">
                                <DeprecatedLeftIconItemStructure>
                                    Menu item
                                </DeprecatedLeftIconItemStructure>
                            </DeprecatedDisabledMenuItemWithTooltip>
                        </Menu>)} services={t.services}/>);
    });
    example("With custom side", () => {
        const ref = React.useRef<ButtonElement>(null);
        return (<MenuAnchor renderButton={buttonProps => (<SecondaryButton {...buttonProps} services={t.services} ref={ref}>
                            Open Me
                        </SecondaryButton>)} renderMenu={menuProps => (<Menu {...menuProps} services={t.services}>
                            <SubmenuItem renderSubmenu={nestedSubmenuProps => (<Submenu ref={nestedSubmenuProps.ref} onHide={nestedSubmenuProps.onHide} focusParent={nestedSubmenuProps.focusParent} services={t.services}>
                                        <DeprecatedDisabledMenuItemWithTooltip disabledReason="Reason why menu item is disabled. There should be a way to surface this information without a tooltip, especially if it's very important. Use disabled menu items as a last resort." services={t.services} side={Side.Right} parentFileName="disabled_menu_item_with_tooltip_examples.tsx">
                                            <DeprecatedLeftIconItemStructure>
                                                Menu item
                                            </DeprecatedLeftIconItemStructure>
                                        </DeprecatedDisabledMenuItemWithTooltip>
                                    </Submenu>)} services={t.services} parentFileName="disabled_menu_item_with_tooltip_examples.tsx">
                                Files
                            </SubmenuItem>
                        </Menu>)} services={t.services}/>);
    });
});
