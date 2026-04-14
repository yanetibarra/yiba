import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { StarIcon } from "asana/web/ui/icons/star_icon";
import { Menu } from "asana/web/ui/menus/menu/menu";
import { CheckboxMenuItem } from "asana/web/ui/menus/menu_item/checkbox_menu_item";
import { KeyboardShortcutLabel } from "asana/web/ui/shortcuts/keyboard_shortcut_label";
import { HStack } from "asana/web/ui/stack/h_stack";
import { VStack } from "asana/web/ui/stack/v_stack";
import { Typography } from "asana/web/ui/typography/typography";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "CheckboxMenuItem",
    category: "Sol menus",
}, s => s.install(uiServiceSet), t => {
    example("basic checkbox menu item", () => {
        const [isSelected, setIsSelected] = React.useState(false);
        const { services } = t;
        return (<Menu services={services} onHide={() => { }} focusOnMount={false}>
                    <CheckboxMenuItem services={services} isSelected={isSelected} onItemSelect={() => setIsSelected(prevIsSelected => !prevIsSelected)} parentFileName="checkbox_menu_item_examples.tsx">
                        You can select me
                    </CheckboxMenuItem>
                </Menu>);
    });
    example("checkbox menu item with customized className", () => {
        const [isSelected, setIsSelected] = React.useState(true);
        const { services } = t;
        return (<Menu services={services} onHide={() => { }} focusOnMount={false}>
                    <CheckboxMenuItem className="CheckboxMenuItem-theBestClass" services={services} isSelected={isSelected} onItemSelect={() => setIsSelected(prevIsSelected => !prevIsSelected)} parentFileName="checkbox_menu_item_examples.tsx">
                        I have a cool class
                    </CheckboxMenuItem>
                </Menu>);
    });
    example("checkbox menu item with keyboard shortcut", () => {
        const [isSelected, setIsSelected] = React.useState(true);
        const { services } = t;
        return (<Menu services={services} onHide={() => { }} focusOnMount={false}>
                    <CheckboxMenuItem className="CheckboxMenuItem-theBestClass" rightIcon={<KeyboardShortcutLabel hasTabKey shortcutKey="T" services={t.services}/>} services={services} isSelected={isSelected} onItemSelect={() => setIsSelected(prevIsSelected => !prevIsSelected)} parentFileName="checkbox_menu_item_examples.tsx">
                        Grape
                    </CheckboxMenuItem>
                </Menu>);
    });
    example("checkbox menu item with description", () => {
        const [isSelected, setIsSelected] = React.useState(true);
        const { services } = t;
        return (<Menu services={services} onHide={() => { }} focusOnMount={false}>
                    <CheckboxMenuItem className="CheckboxMenuItem-theBestClass" description="Grape" services={services} isSelected={isSelected} onItemSelect={() => setIsSelected(prevIsSelected => !prevIsSelected)} parentFileName="checkbox_menu_item_examples.tsx">
                        A tasty fruit
                    </CheckboxMenuItem>
                </Menu>);
    });
    example("disabled and unselected checkbox menu item", () => {
        const { services } = t;
        return (<Menu services={services} onHide={() => { }} focusOnMount={false}>
                    <CheckboxMenuItem services={services} isSelected={false} isDisabled parentFileName="checkbox_menu_item_examples.tsx">
                        You can't select me
                    </CheckboxMenuItem>
                </Menu>);
    });
    example("disabled and selected checkbox menu item", () => {
        const { services } = t;
        return (<Menu services={services} onHide={() => { }} focusOnMount={false}>
                    <CheckboxMenuItem services={services} isSelected isDisabled parentFileName="checkbox_menu_item_examples.tsx">
                        You can't unselect me
                    </CheckboxMenuItem>
                </Menu>);
    });
    example("checkbox menu item with description and inline icon", () => {
        const [isSelected, setIsSelected] = React.useState(true);
        const { services } = t;
        return (<Menu className="CheckboxMenuItemExamples-fixedWidthMenu" services={services} onHide={() => { }} focusOnMount={false}>
                    <CheckboxMenuItem className="CheckboxMenuItem-theBestClass" description="Grape" services={services} isSelected={isSelected} onItemSelect={() => setIsSelected(prevIsSelected => !prevIsSelected)} parentFileName="checkbox_menu_item_examples.tsx">
                        <HStack align="center" gap="spacing-4">
                            <StarIcon ariaLabel="Favorited"/>A tasty fruit
                        </HStack>
                    </CheckboxMenuItem>
                </Menu>);
    });
    example("checkbox menu item with long text and multiple icons", () => {
        const [isSelected, setIsSelected] = React.useState(true);
        const { services } = t;
        return (<Menu className="CheckboxMenuItemExamples-fixedWidthMenu" services={services} onHide={() => { }} focusOnMount={false}>
                    <CheckboxMenuItem className="CheckboxMenuItem-theBestClass" services={services} isSelected={isSelected} onItemSelect={() => setIsSelected(prevIsSelected => !prevIsSelected)} parentFileName="checkbox_menu_item_examples.tsx">
                        <VStack gap="spacing-4">
                            <Typography overflow="wrap" size="medium">
                                My really long name, it just keeps going
                            </Typography>
                            <HStack gap="spacing-4">
                                <StarIcon ariaLabel="Favorited"/>
                                <StarIcon ariaLabel="Favorited"/>
                                <StarIcon ariaLabel="Favorited"/>
                            </HStack>
                        </VStack>
                    </CheckboxMenuItem>
                </Menu>);
    });
});
