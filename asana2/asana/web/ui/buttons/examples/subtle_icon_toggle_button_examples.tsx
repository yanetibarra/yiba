import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type SubtleIconToggleButtonProps, SubtleIconToggleButton, } from "asana/web/ui/buttons/icon_buttons/subtle_icon_toggle_button";
import { FilterIcon } from "asana/web/ui/icons/filter_icon";
import { FilterMiniIcon } from "asana/web/ui/icons/filter_mini_icon";
import { RocketIcon } from "asana/web/ui/icons/rocket_icon";
import cx from "asana/web/ui/util/class_names";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "SubtleIconToggleButton",
    category: "Sol buttons",
}, s => s.install(uiServiceSet), t => {
    const render = (props: Partial<SubtleIconToggleButtonProps>) => {
        return (<div className={cx({
                "SubtleIconToggleButtonExamples--inverseTheme": !!props.isInverse,
            })}>
                    <SubtleIconToggleButton isPressed={!!props.isPressed} aria-label={props["aria-pressed"] ? "Pressed" : "Not pressed"} icon={<RocketIcon />} services={t.services} {...props}/>
                </div>);
    };
    example("not pressed", () => {
        const [isPressed, setIsPressed] = React.useState(false);
        return render({
            isPressed,
            onClick: () => setIsPressed(!isPressed),
        });
    });
    example("pressed", () => {
        const [isPressed, setIsPressed] = React.useState(true);
        return render({
            isPressed,
            onClick: () => setIsPressed(!isPressed),
        });
    });
    example("not pressed, inverse", () => {
        const [isPressed, setIsPressed] = React.useState(false);
        return render({
            isPressed,
            isInverse: true,
            onClick: () => setIsPressed(!isPressed),
        });
    });
    example("pressed, inverse", () => {
        const [isPressed, setIsPressed] = React.useState(true);
        return render({
            isPressed,
            isInverse: true,
            onClick: () => setIsPressed(!isPressed),
        });
    });
    example("not pressed, disabled", () => {
        const [isPressed, setIsPressed] = React.useState(false);
        return render({
            isPressed,
            isDisabled: true,
            onClick: () => setIsPressed(!isPressed),
        });
    });
    example("pressed, disabled", () => {
        const [isPressed, setIsPressed] = React.useState(true);
        return render({
            isPressed,
            isDisabled: true,
            onClick: () => setIsPressed(!isPressed),
        });
    });
    suite("sizes", () => {
        example("small - with mini icon", () => {
            return render({
                size: "small",
                icon: <FilterMiniIcon />,
                "aria-label": "Not filtered",
            });
        });
        example("medium - with standard icon", () => {
            return render({
                size: "medium",
                icon: <FilterIcon />,
                "aria-label": "Not filtered",
            });
        });
        example("large - with standard icon", () => {
            return render({
                size: "large",
                icon: <FilterIcon />,
                "aria-label": "Not filtered",
            });
        });
    });
});
