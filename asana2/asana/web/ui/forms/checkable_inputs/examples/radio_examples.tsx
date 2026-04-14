import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { Radio } from "asana/web/ui/forms/checkable_inputs/radio";
import * as UniqueId from "asana/web/ui/util/unique_id";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
interface ExampleWrapperProps {
    isChecked: boolean;
    isDisabled?: boolean;
    setIsChecked: (isChecked: boolean) => void;
    services: UiServiceSet;
    id: string;
}
examplesSuite({
    name: "Radio",
    category: "Sol forms - inputs",
}, s => s.install(uiServiceSet), t => {
    const render = ({ isChecked, isDisabled = false, setIsChecked, id, services, }: ExampleWrapperProps) => {
        const name = `RadioTest${id}`;
        return (<Radio name={name} checked={isChecked} disabled={isDisabled} onChange={prevChecked => setIsChecked(!prevChecked)} services={services}/>);
    };
    example("Clickable, Not Checked", () => {
        const [isChecked, setIsChecked] = React.useState(false);
        const id = UniqueId.useUniqueId();
        return render({ isChecked, setIsChecked, id, services: t.services });
    });
    example("Checked", () => {
        const [isChecked, setIsChecked] = React.useState(true);
        const id = UniqueId.useUniqueId();
        return render({ isChecked, setIsChecked, id, services: t.services });
    });
    example("Checked Disabled", () => {
        const [isChecked, setIsChecked] = React.useState(true);
        const id = UniqueId.useUniqueId();
        return render({ isChecked, setIsChecked, id, isDisabled: true, services: t.services });
    });
});
