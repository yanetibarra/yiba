import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { StarIcon } from "asana/web/ui/icons/star_icon";
import { Menu } from "asana/web/ui/menus/menu/menu";
import { RadioMenuItem } from "asana/web/ui/menus/menu_item/radio_menu_item";
import { KeyboardShortcutLabel } from "asana/web/ui/shortcuts/keyboard_shortcut_label";
import { HStack } from "asana/web/ui/stack/h_stack";
import { VStack } from "asana/web/ui/stack/v_stack";
import { Typography } from "asana/web/ui/typography/typography";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "RadioMenuItem",
    category: "Sol menus",
}, s => s.install(uiServiceSet), t => {
    example("basic radio menu item", () => {
        const [isSelected, setIsSelected] = React.useState(false);
        const { services } = t;
        return (<Menu services={services} onHide={() => { }} focusOnMount={false}>
                    <RadioMenuItem services={services} isSelected={isSelected} onItemSelect={() => setIsSelected(prevIsSelected => !prevIsSelected)} parentFileName="radio_menu_item_examples.tsx">
                        I'm a radio item
                    </RadioMenuItem>
                </Menu>);
    });
    example("radio menu item with customized className", () => {
        const [isSelected, setIsSelected] = React.useState(true);
        const { services } = t;
        return (<Menu services={services} onHide={() => { }} focusOnMount={false}>
                    <RadioMenuItem className="RadioMenuItem-theBestClass" services={services} isSelected={isSelected} onItemSelect={() => setIsSelected(prevIsSelected => !prevIsSelected)} parentFileName="radio_menu_item_examples.tsx">
                        I have a cool class
                    </RadioMenuItem>
                </Menu>);
    });
    example("radio menu item with keyboard shortcut", () => {
        const [isSelected, setIsSelected] = React.useState(true);
        const { services } = t;
        return (<Menu services={services} onHide={() => { }} focusOnMount={false}>
                    <RadioMenuItem className="RadioMenuItem-theBestClass" rightIcon={<KeyboardShortcutLabel hasTabKey shortcutKey="T" services={services}/>} services={services} isSelected={isSelected} onItemSelect={() => setIsSelected(prevIsSelected => !prevIsSelected)} parentFileName="radio_menu_item_examples.tsx">
                        Add tags
                    </RadioMenuItem>
                </Menu>);
    });
    example("radio menu item with description and icon", () => {
        const [isSelected, setIsSelected] = React.useState(true);
        const { services } = t;
        return (<Menu services={services} onHide={() => { }} focusOnMount={false}>
                    <RadioMenuItem className="RadioMenuItem-theBestClass" rightIcon={<StarIcon />} services={services} isSelected={isSelected} onItemSelect={() => setIsSelected(prevIsSelected => !prevIsSelected)} parentFileName="radio_menu_item_examples.tsx">
                        Add tags
                    </RadioMenuItem>
                </Menu>);
    });
    example("disabled and unselected radio menu item", () => {
        const { services } = t;
        return (<Menu services={services} onHide={() => { }} focusOnMount={false}>
                    <RadioMenuItem services={services} isSelected={false} isDisabled parentFileName="radio_menu_item_examples.tsx">
                        You can't select me
                    </RadioMenuItem>
                </Menu>);
    });
    example("disabled and selected radio menu item", () => {
        const { services } = t;
        return (<Menu services={services} onHide={() => { }} focusOnMount={false}>
                    <RadioMenuItem services={services} isSelected isDisabled parentFileName="radio_menu_item_examples.tsx">
                        You can't unselect me
                    </RadioMenuItem>
                </Menu>);
    });
    example("radio menu item with description and inline icon", () => {
        const [isSelected, setIsSelected] = React.useState(true);
        const { services } = t;
        return (<Menu services={services} onHide={() => { }} focusOnMount={false}>
                    <RadioMenuItem services={services} isSelected={isSelected} onItemSelect={() => setIsSelected(prevIsSelected => !prevIsSelected)} parentFileName="radio_menu_item_examples.tsx" description="Choose me!">
                        <HStack align="center" gap="spacing-4">
                            <StarIcon ariaLabel="Favorited"/>
                            I'm a radio item
                        </HStack>
                    </RadioMenuItem>
                </Menu>);
    });
    example("radio menu item with a fully custom template", () => {
        const [isSelected, setIsSelected] = React.useState(true);
        const { services } = t;
        return (<Menu className="RadioMenuItemExamples-fixedWidthMenu" services={services} onHide={() => { }} focusOnMount={false}>
                    <RadioMenuItem services={services} isSelected={isSelected} onItemSelect={() => setIsSelected(prevIsSelected => !prevIsSelected)} parentFileName="radio_menu_item_examples.tsx">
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
                    </RadioMenuItem>
                </Menu>);
    });
});
