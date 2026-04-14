import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { Select } from "asana/web/ui/forms/selects/select/select";
import { SingleSelectItem } from "asana/web/ui/forms/selects/select_item/single_select_item";
import { SelectSeparator } from "asana/web/ui/forms/selects/util/select_separator";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "SelectSeparator",
    category: "Sol forms - selects",
}, s => s.install(uiServiceSet), t => {
    example("select with select separators", () => {
        const [activeItem, setActiveItem] = React.useState<number>(0);
        return (<Select onHide={() => { }} focusOnMount={false} services={t.services} selectionType="single">
                    <SingleSelectItem isSelected={activeItem === 0} onItemSelect={() => setActiveItem(0)} services={t.services} parentFileName="select_separator_examples.tsx">
                        I'm all alone
                    </SingleSelectItem>
                    <SelectSeparator />
                    <SingleSelectItem isSelected={activeItem === 1} onItemSelect={() => setActiveItem(1)} services={t.services} parentFileName="select_separator_examples.tsx">
                        I have a friend
                    </SingleSelectItem>
                    <SingleSelectItem isSelected={activeItem === 2} onItemSelect={() => setActiveItem(2)} services={t.services} parentFileName="select_separator_examples.tsx">
                        I am the friend
                    </SingleSelectItem>
                    <SelectSeparator className="MenuSeparatorExamples-test"/>
                    <SingleSelectItem isSelected={activeItem === 3} onItemSelect={() => setActiveItem(3)} services={t.services} parentFileName="select_separator_examples.tsx">
                        I am also separated
                    </SingleSelectItem>
                </Select>);
    });
});
