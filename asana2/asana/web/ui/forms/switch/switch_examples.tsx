import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type SwitchProps, Switch } from "asana/web/ui/forms/switch/switch";
import * as UniqueId from "asana/web/ui/util/unique_id";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "Switch",
    category: "Sol forms - other",
}, s => s.install(uiServiceSet), t => {
    function render(overrideProps: Partial<SwitchProps> & {
        setIsChecked: (isChecked: boolean) => void;
    }) {
        return (<Switch id={`switch_id_${UniqueId.claim()}`} services={t.services} {...overrideProps} checked={!!overrideProps.checked} setChecked={() => overrideProps.setIsChecked(!overrideProps.checked)}/>);
    }
    example("Small size, checked is true", () => {
        const [isChecked, setIsChecked] = React.useState(true);
        return render({
            size: "small",
            checked: isChecked,
            setIsChecked,
        });
    });
    example("Small size, checked false and disabled false", () => {
        const [isChecked, setIsChecked] = React.useState(false);
        return render({
            size: "small",
            checked: isChecked,
            setIsChecked,
            disabled: false,
        });
    });
    example("Small size, checked false and disabled true", () => {
        const [isChecked, setIsChecked] = React.useState(true);
        return render({
            size: "small",
            checked: isChecked,
            setIsChecked,
            disabled: true,
        });
    });
    example("Medium size, checked is true", () => {
        const [isChecked, setIsChecked] = React.useState(true);
        return render({
            size: "medium",
            checked: isChecked,
            setIsChecked,
        });
    });
    example("Medium size, checked is false", () => {
        const [isChecked, setIsChecked] = React.useState(false);
        return render({
            size: "medium",
            checked: isChecked,
            setIsChecked,
        });
    });
    example("Medium size, checked false and disabled true", () => {
        const [isChecked, setIsChecked] = React.useState(false);
        return render({
            size: "medium",
            checked: isChecked,
            setIsChecked,
            disabled: true,
        });
    });
    example("Medium size, checked true and disabled true", () => {
        const [isChecked, setIsChecked] = React.useState(true);
        return render({
            size: "medium",
            checked: isChecked,
            setIsChecked,
            disabled: true,
        });
    });
    example("Large size, checked is true", () => {
        const [isChecked, setIsChecked] = React.useState(true);
        return render({
            size: "large",
            checked: isChecked,
            setIsChecked,
        });
    });
    example("Large size, checked is false", () => {
        const [isChecked, setIsChecked] = React.useState(false);
        return render({
            size: "large",
            checked: isChecked,
            setIsChecked,
        });
    });
});
