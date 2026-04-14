import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { Select } from "asana/web/ui/forms/selects/select/select";
import { SingleSelectItem } from "asana/web/ui/forms/selects/select_item/single_select_item";
import { StarIcon } from "asana/web/ui/icons/star_icon";
import { KeyboardShortcutLabel } from "asana/web/ui/shortcuts/keyboard_shortcut_label";
import { HStack } from "asana/web/ui/stack/h_stack";
import { VStack } from "asana/web/ui/stack/v_stack";
import { Typography } from "asana/web/ui/typography/typography";
import { beforeEach, example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "SingleSelectItem",
    category: "Sol forms - selects",
}, s => s.install(uiServiceSet), t => {
    example("unchecked single select item", () => {
        const { services } = t;
        const [isChecked, setIsChecked] = React.useState(false);
        return (<Select onHide={() => { }} focusOnMount={false} services={services} selectionType="single">
                    <SingleSelectItem isSelected={isChecked} onItemSelect={() => {
                setIsChecked(prev => !prev);
            }} services={services} parentFileName="single_select_item_examples.tsx">
                        Asana
                    </SingleSelectItem>
                </Select>);
    });
    example("checked single select item", () => {
        const { services } = t;
        const [isChecked, setIsChecked] = React.useState(true);
        return (<Select onHide={() => { }} focusOnMount={false} services={services} selectionType="single">
                    <SingleSelectItem isSelected={isChecked} onItemSelect={() => {
                setIsChecked(prev => !prev);
            }} services={services} parentFileName="single_select_item_examples.tsx">
                        Asana
                    </SingleSelectItem>
                </Select>);
    });
    example("single select item with a description", () => {
        const { services } = t;
        const [isChecked, setIsChecked] = React.useState(true);
        return (<Select onHide={() => { }} focusOnMount={false} services={services} selectionType="single">
                    <SingleSelectItem isSelected={isChecked} onItemSelect={() => {
                setIsChecked(prev => !prev);
            }} description="Recommended" services={services} parentFileName="single_select_item_examples.tsx">
                        Asana
                    </SingleSelectItem>
                </Select>);
    });
    example("single select item with a right icon", () => {
        const { services } = t;
        const [isChecked, setIsChecked] = React.useState(false);
        return (<Select onHide={() => { }} focusOnMount={false} services={services} selectionType="single">
                    <SingleSelectItem isSelected={isChecked} onItemSelect={() => {
                setIsChecked(prev => !prev);
            }} services={services} rightIcon={<KeyboardShortcutLabel hasTabKey shortcutKey="T" services={t.services}/>} parentFileName="single_select_item_examples.tsx">
                        Asana
                    </SingleSelectItem>
                </Select>);
    });
    example("single select item with a description and right icon", () => {
        const { services } = t;
        const [isChecked, setIsChecked] = React.useState(true);
        return (<Select onHide={() => { }} focusOnMount={false} services={services} selectionType="single">
                    <SingleSelectItem isSelected={isChecked} onItemSelect={() => {
                setIsChecked(prev => !prev);
            }} services={services} description="Recommended" rightIcon={<KeyboardShortcutLabel hasTabKey shortcutKey="T" services={t.services}/>} parentFileName="single_select_item_examples.tsx">
                        Asana
                    </SingleSelectItem>
                </Select>);
    });
    example("disabled and unchecked single select item", () => {
        const { services } = t;
        return (<Select onHide={() => { }} focusOnMount={false} services={services} selectionType="single">
                    <SingleSelectItem isSelected={false} services={services} isDisabled parentFileName="single_select_item_examples.tsx">
                        Asana
                    </SingleSelectItem>
                </Select>);
    });
    example("disabled and checked single select item", () => {
        const { services } = t;
        return (<Select onHide={() => { }} focusOnMount={false} services={services} selectionType="single">
                    <SingleSelectItem isSelected services={services} isDisabled parentFileName="single_select_item_examples.tsx">
                        Asana
                    </SingleSelectItem>
                </Select>);
    });
    example("with a description and an extra inline icon", () => {
        const { services } = t;
        const [isChecked, setIsChecked] = React.useState(true);
        return (<Select onHide={() => { }} focusOnMount={false} services={services} selectionType="single">
                    <SingleSelectItem isSelected={isChecked} onItemSelect={() => {
                setIsChecked(prev => !prev);
            }} description="Recommended" services={services} parentFileName="single_select_item_examples.tsx">
                        <HStack align="center" gap="spacing-4">
                            <StarIcon ariaLabel="Favorited"/>
                            Asana
                        </HStack>
                    </SingleSelectItem>
                </Select>);
    });
    example("[theme consistency] with a fully custom template", () => {
        const { services } = t;
        const [isChecked, setIsChecked] = React.useState(true);
        return (<Select onHide={() => { }} focusOnMount={false} services={services} selectionType="single" className="SingleSelectItemExamples-fixedWidthMenu">
                    <SingleSelectItem isSelected={isChecked} onItemSelect={() => {
                setIsChecked(prev => !prev);
            }} services={services} parentFileName="single_select_item_examples.tsx">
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
                    </SingleSelectItem>
                </Select>);
    });
    suite("with dsys_menu_select_item_theme_consistency experiment enabled (remove backwards compatibility icon positioning adjustment)", () => {
        beforeEach(() => {
            t.services.experiments.mockExperimentalFeatureEnabled("dsys_menu_select_item_theme_consistency");
        });
        example("[theme consistency] unchecked single select item", () => {
            const { services } = t;
            const [isChecked, setIsChecked] = React.useState(false);
            return (<Select onHide={() => { }} focusOnMount={false} services={services} selectionType="single">
                            <SingleSelectItem isSelected={isChecked} onItemSelect={() => {
                    setIsChecked(prev => !prev);
                }} services={services} parentFileName="single_select_item_examples.tsx">
                                Asana
                            </SingleSelectItem>
                        </Select>);
        });
        example("[theme consistency] checked single select item", () => {
            const { services } = t;
            const [isChecked, setIsChecked] = React.useState(true);
            return (<Select onHide={() => { }} focusOnMount={false} services={services} selectionType="single">
                            <SingleSelectItem isSelected={isChecked} onItemSelect={() => {
                    setIsChecked(prev => !prev);
                }} services={services} parentFileName="single_select_item_examples.tsx">
                                Asana
                            </SingleSelectItem>
                        </Select>);
        });
        example("[theme consistency] single select item with a description", () => {
            const { services } = t;
            const [isChecked, setIsChecked] = React.useState(true);
            return (<Select onHide={() => { }} focusOnMount={false} services={services} selectionType="single">
                            <SingleSelectItem isSelected={isChecked} onItemSelect={() => {
                    setIsChecked(prev => !prev);
                }} description="Recommended" services={services} parentFileName="single_select_item_examples.tsx">
                                Asana
                            </SingleSelectItem>
                        </Select>);
        });
        example("[theme consistency] single select item with a right icon", () => {
            const { services } = t;
            const [isChecked, setIsChecked] = React.useState(false);
            return (<Select onHide={() => { }} focusOnMount={false} services={services} selectionType="single">
                            <SingleSelectItem isSelected={isChecked} onItemSelect={() => {
                    setIsChecked(prev => !prev);
                }} services={services} rightIcon={<KeyboardShortcutLabel hasTabKey shortcutKey="T" services={t.services}/>} parentFileName="single_select_item_examples.tsx">
                                Asana
                            </SingleSelectItem>
                        </Select>);
        });
        example("[theme consistency] single select item with a description and right icon", () => {
            const { services } = t;
            const [isChecked, setIsChecked] = React.useState(true);
            return (<Select onHide={() => { }} focusOnMount={false} services={services} selectionType="single">
                                <SingleSelectItem isSelected={isChecked} onItemSelect={() => {
                    setIsChecked(prev => !prev);
                }} services={services} description="Recommended" rightIcon={<KeyboardShortcutLabel hasTabKey shortcutKey="T" services={t.services}/>} parentFileName="single_select_item_examples.tsx">
                                    Asana
                                </SingleSelectItem>
                            </Select>);
        });
        example("[theme consistency] disabled and unchecked single select item", () => {
            const { services } = t;
            return (<Select onHide={() => { }} focusOnMount={false} services={services} selectionType="single">
                            <SingleSelectItem isSelected={false} services={services} isDisabled parentFileName="single_select_item_examples.tsx">
                                Asana
                            </SingleSelectItem>
                        </Select>);
        });
        example("[theme consistency] disabled and checked single select item", () => {
            const { services } = t;
            return (<Select onHide={() => { }} focusOnMount={false} services={services} selectionType="single">
                            <SingleSelectItem isSelected services={services} isDisabled parentFileName="single_select_item_examples.tsx">
                                Asana
                            </SingleSelectItem>
                        </Select>);
        });
        example("[theme consistency] with a description and an extra inline icon", () => {
            const { services } = t;
            const [isChecked, setIsChecked] = React.useState(true);
            return (<Select onHide={() => { }} focusOnMount={false} services={services} selectionType="single">
                            <SingleSelectItem isSelected={isChecked} onItemSelect={() => {
                    setIsChecked(prev => !prev);
                }} description="Recommended" services={services} parentFileName="single_select_item_examples.tsx">
                                <HStack align="center" gap="spacing-4">
                                    <StarIcon ariaLabel="Favorited"/>
                                    Asana
                                </HStack>
                            </SingleSelectItem>
                        </Select>);
        });
        example("[theme consistency] with a fully custom template", () => {
            const { services } = t;
            const [isChecked, setIsChecked] = React.useState(true);
            return (<Select onHide={() => { }} focusOnMount={false} services={services} selectionType="single" className="SingleSelectItemExamples-fixedWidthMenu">
                            <SingleSelectItem isSelected={isChecked} onItemSelect={() => {
                    setIsChecked(prev => !prev);
                }} services={services} parentFileName="single_select_item_examples.tsx">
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
                            </SingleSelectItem>
                        </Select>);
        });
    });
});
