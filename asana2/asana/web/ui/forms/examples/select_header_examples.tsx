import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { Select } from "asana/web/ui/forms/selects/select/select";
import { SingleSelectItem } from "asana/web/ui/forms/selects/select_item/single_select_item";
import { SelectHeader } from "asana/web/ui/forms/selects/util/select_header";
import * as UniqueId from "asana/web/ui/util/unique_id";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "SelectHeader",
    category: "Sol forms - selects",
}, s => s.install(uiServiceSet), t => {
    example("select with select header", () => {
        const WrapperComponent = () => {
            const fruits = ["Apple", "Orange", "Persimmon"];
            const [activeFruit, setActiveFruit] = React.useState(fruits[0]);
            const menuHeaderId = UniqueId.useUniqueId();
            return (<Select onHide={() => { }} focusOnMount={false} services={t.services} selectionType="single">
                        <SelectHeader id={menuHeaderId} label="Fruits" services={t.services}/>
                        {fruits.map(fruit => (<SingleSelectItem key={fruit} aria-describedby={menuHeaderId} isSelected={activeFruit === fruit} onItemSelect={() => setActiveFruit(fruit)} services={t.services} parentFileName="select_header_examples.tsx">
                                {fruit}
                            </SingleSelectItem>))}
                    </Select>);
        };
        return <WrapperComponent />;
    });
});
