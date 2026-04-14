import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { Select } from "asana/web/ui/forms/selects/select/select";
import { MultiSelectItem } from "asana/web/ui/forms/selects/select_item/multi_select_item";
import { StarIcon } from "asana/web/ui/icons/star_icon";
import { KeyboardShortcutLabel } from "asana/web/ui/shortcuts/keyboard_shortcut_label";
import { HStack } from "asana/web/ui/stack/h_stack";
import { VStack } from "asana/web/ui/stack/v_stack";
import { Typography } from "asana/web/ui/typography/typography";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "MultiSelectItem",
    category: "Sol forms - selects",
}, s => s.install(uiServiceSet), t => {
    example("unchecked multi-select item", () => {
        const { services } = t;
        const [isSelected, setIsSelected] = React.useState(false);
        return (<Select onHide={() => { }} focusOnMount={false} services={services} selectionType="multi">
                    <MultiSelectItem services={services} isSelected={isSelected} onItemSelect={() => {
                setIsSelected(prev => !prev);
            }} parentFileName="multi_select_item_examples.tsx">
                        Menu item
                    </MultiSelectItem>
                </Select>);
    });
    example("checked multi-select item", () => {
        const { services } = t;
        const [isSelected, setIsSelected] = React.useState(true);
        return (<Select onHide={() => { }} focusOnMount={false} services={services} selectionType="multi">
                    <MultiSelectItem services={services} isSelected={isSelected} onItemSelect={() => {
                setIsSelected(prev => !prev);
            }} parentFileName="multi_select_item_examples.tsx">
                        Menu item
                    </MultiSelectItem>
                </Select>);
    });
    example("multi-select item with a description", () => {
        const { services } = t;
        const [isSelected, setIsSelected] = React.useState(true);
        return (<Select onHide={() => { }} focusOnMount={false} services={services} selectionType="multi">
                    <MultiSelectItem services={services} isSelected={isSelected} onItemSelect={() => {
                setIsSelected(prev => !prev);
            }} description="Label" parentFileName="multi_select_item_examples.tsx">
                        Menu item
                    </MultiSelectItem>
                </Select>);
    });
    example("multi-select item with a right icon", () => {
        const { services } = t;
        const [isSelected, setIsSelected] = React.useState(false);
        return (<Select onHide={() => { }} focusOnMount={false} services={services} selectionType="multi">
                    <MultiSelectItem services={services} isSelected={isSelected} onItemSelect={() => {
                setIsSelected(prev => !prev);
            }} rightIcon={<KeyboardShortcutLabel hasTabKey shortcutKey="T" services={t.services}/>} parentFileName="multi_select_item_examples.tsx">
                        Menu item
                    </MultiSelectItem>
                </Select>);
    });
    example("multi-select item with a description and right icon", () => {
        const { services } = t;
        const [isSelected, setIsSelected] = React.useState(true);
        return (<Select onHide={() => { }} focusOnMount={false} services={services} selectionType="multi">
                    <MultiSelectItem services={services} isSelected={isSelected} onItemSelect={() => {
                setIsSelected(prev => !prev);
            }} description="Label" rightIcon={<KeyboardShortcutLabel hasTabKey shortcutKey="T" services={t.services}/>} parentFileName="multi_select_item_examples.tsx">
                        Menu item
                    </MultiSelectItem>
                </Select>);
    });
    example("disabled and unchecked multi-select item", () => {
        const { services } = t;
        return (<Select onHide={() => { }} focusOnMount={false} services={services} selectionType="multi">
                    <MultiSelectItem services={services} isSelected={false} isDisabled parentFileName="multi_select_item_examples.tsx">
                        Menu item
                    </MultiSelectItem>
                </Select>);
    });
    example("disabled and checked multi-select item", () => {
        const { services } = t;
        return (<Select onHide={() => { }} focusOnMount={false} services={services} selectionType="multi">
                    <MultiSelectItem services={services} isSelected isDisabled parentFileName="multi_select_item_examples.tsx">
                        Menu item
                    </MultiSelectItem>
                </Select>);
    });
    example("multi-select item with a description and extra inline icon", () => {
        const { services } = t;
        const [isSelected, setIsSelected] = React.useState(true);
        return (<Select onHide={() => { }} focusOnMount={false} services={services} selectionType="multi">
                    <MultiSelectItem services={services} isSelected={isSelected} onItemSelect={() => {
                setIsSelected(prev => !prev);
            }} description="Label" parentFileName="multi_select_item_examples.tsx">
                        <HStack align="center" gap="spacing-4">
                            <StarIcon ariaLabel="Favorited"/>
                            Menu Item
                        </HStack>
                    </MultiSelectItem>
                </Select>);
    });
    example("multi-select item with a fully custom template", () => {
        const { services } = t;
        const [isSelected, setIsSelected] = React.useState(true);
        return (<Select onHide={() => { }} focusOnMount={false} services={services} selectionType="multi" className="MultiSelectItemExamples-fixedWidthMenu">
                    <MultiSelectItem services={services} isSelected={isSelected} onItemSelect={() => {
                setIsSelected(prev => !prev);
            }} parentFileName="multi_select_item_examples.tsx">
                        <VStack gap="spacing-4">
                            <Typography overflow="wrap" size="medium">
                                My really long menu item name, it just keeps going
                            </Typography>
                            <HStack gap="spacing-4">
                                <StarIcon ariaLabel="Favorited"/>
                                <StarIcon ariaLabel="Favorited"/>
                                <StarIcon ariaLabel="Favorited"/>
                            </HStack>
                        </VStack>
                    </MultiSelectItem>
                </Select>);
    });
});
