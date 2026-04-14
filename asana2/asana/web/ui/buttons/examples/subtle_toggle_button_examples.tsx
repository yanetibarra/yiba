import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type SubtleToggleButtonProps, SubtleToggleButton, } from "asana/web/ui/buttons/subtle_toggle_button";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "SubtleToggleButton",
    category: "Sol buttons",
}, s => s.install(uiServiceSet), t => {
    const render = (props: Partial<SubtleToggleButtonProps>) => {
        return (<SubtleToggleButton {...props} services={t.services} isPressed={!!props.isPressed}>
                    Enable thrusters
                </SubtleToggleButton>);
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
    example("size: small", () => {
        const [isPressed, setIsPressed] = React.useState(false);
        return render({
            isPressed,
            size: "small",
            onClick: () => setIsPressed(!isPressed),
        });
    });
    example("size: medium", () => {
        const [isPressed, setIsPressed] = React.useState(false);
        return render({
            isPressed,
            size: "medium",
            onClick: () => setIsPressed(!isPressed),
        });
    });
    example("size: large", () => {
        const [isPressed, setIsPressed] = React.useState(false);
        return render({
            isPressed,
            size: "large",
            onClick: () => setIsPressed(!isPressed),
        });
    });
});
