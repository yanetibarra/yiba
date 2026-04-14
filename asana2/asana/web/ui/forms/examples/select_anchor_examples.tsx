import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { SecondaryButton } from "asana/web/ui/buttons/secondary_button";
import { Select } from "asana/web/ui/forms/selects/select/select";
import { MultiSelectItem } from "asana/web/ui/forms/selects/select_item/multi_select_item";
import { SingleSelectItem } from "asana/web/ui/forms/selects/select_item/single_select_item";
import { SelectAnchor, Align } from "asana/web/ui/forms/selects/util/select_anchor";
import { ChevronDownMiniIcon } from "asana/web/ui/icons/chevron_down_mini_icon";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "SelectAnchor",
    category: "Sol forms - selects",
}, s => s.install(uiServiceSet), t => {
    example("anchor for single select with start align", () => {
        const { services } = t;
        const [isChecked, setIsChecked] = React.useState(false);
        return (<SelectAnchor renderButton={buttonProps => (<SecondaryButton {...buttonProps} services={services} rightIcon={<ChevronDownMiniIcon />}>
                            Anchor button
                        </SecondaryButton>)} layerAlign={Align.Start} renderSelect={selectProps => (<Select onHide={selectProps.onHide} services={services} selectionType="single">
                            <SingleSelectItem isSelected={isChecked} onItemSelect={() => setIsChecked(prevIsChecked => !prevIsChecked)} services={services} parentFileName="select_anchor_examples.tsx">
                                Single select item
                            </SingleSelectItem>
                        </Select>)} services={services}/>);
    });
    example("anchor for multi select with end align", () => {
        const { services } = t;
        const [isSelected, setIsSelected] = React.useState(false);
        return (<SelectAnchor renderButton={buttonProps => (<SecondaryButton {...buttonProps} services={services} rightIcon={<ChevronDownMiniIcon />}>
                            Anchor button
                        </SecondaryButton>)} layerAlign={Align.End} renderSelect={selectProps => (<Select onHide={selectProps.onHide} services={services} selectionType="multi">
                            <MultiSelectItem isSelected={isSelected} onItemSelect={() => setIsSelected(prevIsSelected => !prevIsSelected)} services={services} parentFileName="select_anchor_examples.tsx">
                                Multi select item
                            </MultiSelectItem>
                        </Select>)} services={services}/>);
    });
});
