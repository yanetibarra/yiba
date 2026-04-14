import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import type { ButtonElement } from "asana/web/ui/buttons/interfaces/button_prop_types";
import { SecondaryButton } from "asana/web/ui/buttons/secondary_button";
import { FormElementButton } from "asana/web/ui/forms/form_element_button";
import { PaginatedSelect } from "asana/web/ui/forms/selects/select/paginated_select";
import { Select } from "asana/web/ui/forms/selects/select/select";
import { MultiSelectItem } from "asana/web/ui/forms/selects/select_item/multi_select_item";
import { SingleSelectItem } from "asana/web/ui/forms/selects/select_item/single_select_item";
import { SelectAnchor, Align } from "asana/web/ui/forms/selects/util/select_anchor";
import { ChevronDownMiniIcon } from "asana/web/ui/icons/chevron_down_mini_icon";
import { FoodAndDrinkIcon } from "asana/web/ui/icons/food_and_drink_icon";
import { VStack } from "asana/web/ui/stack/v_stack";
import { Tooltip } from "asana/web/ui/tooltip/tooltip";
import { TooltipAnchor, TooltipAnchorSide, } from "asana/web/ui/tooltip/tooltip_anchor/tooltip_anchor";
import { InlineText } from "asana/web/ui/typography/inline_text";
import { Paragraph } from "asana/web/ui/typography/paragraph";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
import React from "react";
examplesSuite({
    name: "SelectPatterns",
    category: "Sol forms - selects",
}, s => s.install(uiServiceSet), t => {
    const fruits = ["apple", "orange", "pineapple", "banana", "kiwi", "grape", "lychee"];
    example("Select pattern 1", () => {
        const { services } = t;
        const _buttonRef = React.createRef<ButtonElement>();
        const exampleFruits = [...fruits, "the most really delicious tasty fruit"];
        const [activeItem, setActiveItem] = React.useState<string>(exampleFruits[0]);
        return (<VStack gap="spacing-16" align="start">
                    <Paragraph>A select composed of single-select and disabled items.</Paragraph>
                    <SelectAnchor renderButton={buttonProps => (<SecondaryButton {...buttonProps} ref={_buttonRef} services={services} rightIcon={<ChevronDownMiniIcon />}>
                                {activeItem}
                            </SecondaryButton>)} layerAlign={Align.Start} renderSelect={selectProps => (<Select onHide={selectProps.onHide} services={services} selectionType="single" className="SelectPatternsExamples-select--withMaxWidth">
                                {exampleFruits.map((fruit, i) => (<SingleSelectItem key={fruit} onItemSelect={() => setActiveItem(fruit)} isSelected={fruit === activeItem} services={services} isDisabled={i % 3 === 1} parentFileName="select_pattern_examples.tsx">
                                        {fruit}
                                    </SingleSelectItem>))}
                            </Select>)} services={services}/>
                </VStack>);
    });
    example("Select pattern 2", () => {
        const { services } = t;
        const _buttonRef = React.createRef<ButtonElement>();
        type CheckedItems = Record<string, boolean>;
        const [checkedItems, setCheckedItem] = React.useState<CheckedItems>({});
        const getLabel = () => {
            const checkedItemsCount = Object.values(checkedItems).filter(Boolean).length;
            return checkedItemsCount > 0
                ? `${checkedItemsCount} fruit${checkedItemsCount > 1 ? "s" : ""} selected`
                : "Select fruits";
        };
        return (<VStack gap="spacing-16" align="start">
                    <Paragraph>
                        A select composed of multi-select items with description labels.
                    </Paragraph>
                    <SelectAnchor renderButton={buttonProps => (<SecondaryButton {...buttonProps} ref={_buttonRef} services={services} rightIcon={<ChevronDownMiniIcon />}>
                                {getLabel()}
                            </SecondaryButton>)} layerAlign={Align.Start} renderSelect={selectProps => (<Select onHide={selectProps.onHide} services={services} selectionType="multi">
                                {fruits.map(fruit => (<MultiSelectItem key={fruit} onItemSelect={() => setCheckedItem(staleFruits => ({
                        ...staleFruits,
                        ...{ [fruit]: !checkedItems[fruit] },
                    }))} isSelected={checkedItems[fruit]} description="Fruit" services={services} parentFileName="select_pattern_examples.tsx">
                                        {fruit}
                                    </MultiSelectItem>))}
                            </Select>)} services={services}/>
                </VStack>);
    });
    example("Select pattern 3", () => {
        const { services } = t;
        const _buttonRef = React.createRef<ButtonElement>();
        const [activeItem, setActiveItem] = React.useState<string>(fruits[0]);
        return (<VStack gap="spacing-16" align="start">
                    <Paragraph>
                        A select composed of single-select items, some of which have tooltips.
                    </Paragraph>
                    <SelectAnchor renderButton={buttonProps => (<SecondaryButton {...buttonProps} ref={_buttonRef} services={services} rightIcon={<ChevronDownMiniIcon />}>
                                {activeItem}
                            </SecondaryButton>)} layerAlign={Align.Start} renderSelect={selectProps => (<Select onHide={selectProps.onHide} services={services} selectionType="single">
                                {fruits.map((fruit, i) => i % 3 === 1 ? (<TooltipAnchor key={fruit} type="label" side={TooltipAnchorSide.Right} layer={<Tooltip services={services}>
                                                    I'm a {fruit} tooltip!
                                                </Tooltip>} services={services}>
                                            <SingleSelectItem key={fruit} onItemSelect={() => setActiveItem(fruit)} isSelected={fruit === activeItem} services={services} parentFileName="select_pattern_examples.tsx">
                                                {fruit}
                                            </SingleSelectItem>
                                        </TooltipAnchor>) : (<SingleSelectItem key={fruit} onItemSelect={() => setActiveItem(fruit)} isSelected={fruit === activeItem} services={services} parentFileName="select_pattern_examples.tsx">
                                            {fruit}
                                        </SingleSelectItem>))}
                            </Select>)} services={services}/>
                </VStack>);
    });
    example("Select pattern 4", () => {
        const { services } = t;
        const _buttonRef = React.createRef<ButtonElement>();
        type CheckedItems = Record<string, boolean>;
        const [checkedItems, setCheckedItem] = React.useState<CheckedItems>({});
        const getLabel = () => {
            const checkedItemsCount = Object.values(checkedItems).filter(Boolean).length;
            return checkedItemsCount > 0
                ? `${checkedItemsCount} fruit${checkedItemsCount > 1 ? "s" : ""} selected`
                : "Select fruits";
        };
        return (<VStack gap="spacing-16" align="start">
                    <Paragraph>
                        A paginated select composed of multi-select items and disabled items.
                    </Paragraph>
                    <SelectAnchor renderButton={buttonProps => (<SecondaryButton {...buttonProps} ref={_buttonRef} services={services} rightIcon={<ChevronDownMiniIcon />}>
                                {getLabel()}
                            </SecondaryButton>)} layerAlign={Align.Start} renderSelect={selectProps => (<PaginatedSelect onHide={selectProps.onHide} services={services} isLoading onLoadMore={Functions.noop} selectionType="multi">
                                {fruits.map((fruit, i) => (<MultiSelectItem key={fruit} onItemSelect={() => setCheckedItem(staleFruits => ({
                        ...staleFruits,
                        ...{ [fruit]: !checkedItems[fruit] },
                    }))} isSelected={checkedItems[fruit]} isDisabled={i % 3 === 1} services={services} parentFileName="select_pattern_examples.tsx">
                                        {fruit}
                                    </MultiSelectItem>))}
                            </PaginatedSelect>)} services={services}/>
                </VStack>);
    });
    example("Select pattern 5", () => {
        const spicyFruits = ["pear", "Rhode Island Greening apple"];
        const { services } = t;
        const _buttonRef = React.createRef<ButtonElement>();
        const [activeItem, setActiveItem] = React.useState<string>(spicyFruits[0]);
        return (<VStack style={{ width: 200 }} gap="spacing-16">
                    <Paragraph>
                        A select composed of items with user-generated names of varying length.
                    </Paragraph>
                    <SelectAnchor renderButton={buttonProps => (<FormElementButton {...buttonProps} ref={_buttonRef} services={services} icon={<FoodAndDrinkIcon />} rightIcon={<ChevronDownMiniIcon />}>
                                <InlineText overflow="truncate">{activeItem}</InlineText>
                            </FormElementButton>)} layerAlign={Align.Start} renderSelect={selectProps => (<Select onHide={selectProps.onHide} services={services} selectionType="single">
                                {spicyFruits.map((fruit, i) => (<SingleSelectItem key={fruit} onItemSelect={() => setActiveItem(fruit)} isSelected={fruit === activeItem} services={services} parentFileName="select_pattern_examples.tsx">
                                        {fruit}
                                    </SingleSelectItem>))}
                            </Select>)} services={services}/>
                </VStack>);
    });
    example("Select pattern 6", () => {
        const spicyFruits = [
            {
                name: "The most tasty and delicious pear that you've ever had",
                description: "So good",
            },
            {
                name: "A nice ripe banana that is just the right color and consistency",
                description: undefined,
            },
        ];
        const { services } = t;
        const _buttonRef = React.createRef<ButtonElement>();
        const [activeItemIndex, setActiveItemIndex] = React.useState<number>(0);
        return (<VStack style={{ width: 200 }} gap="spacing-16">
                    <Paragraph>
                        A select composed of items with long names and a max container width
                    </Paragraph>
                    <SelectAnchor renderButton={buttonProps => (<FormElementButton {...buttonProps} ref={_buttonRef} services={services} rightIcon={<ChevronDownMiniIcon />}>
                                <InlineText overflow="truncate">
                                    {spicyFruits[activeItemIndex].name}
                                </InlineText>
                            </FormElementButton>)} layerAlign={Align.Start} renderSelect={selectProps => (<Select onHide={selectProps.onHide} services={services} selectionType="single" className="SelectPatternsExamples-select--withMaxWidth">
                                {spicyFruits.map((fruitObject, i) => (<SingleSelectItem key={fruitObject.name} onItemSelect={() => setActiveItemIndex(i)} isSelected={i === activeItemIndex} description={fruitObject.description} services={services} parentFileName="select_pattern_examples.tsx">
                                        {fruitObject.name}
                                    </SingleSelectItem>))}
                            </Select>)} services={services}/>
                </VStack>);
    });
});
