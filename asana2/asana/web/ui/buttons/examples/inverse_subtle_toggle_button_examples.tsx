import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type InverseSubtleToggleButtonProps, InverseSubtleToggleButton, } from "asana/web/ui/buttons/inverse_subtle_toggle_button";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "InverseSubtleToggleButton",
    category: "Sol buttons",
}, s => s.install(uiServiceSet), t => {
    const render = (props: Partial<InverseSubtleToggleButtonProps>) => {
        return (<div className="InverseSubtleToggleButtonExamples--background">
                    <InverseSubtleToggleButton {...props} isPressed={!!props.isPressed} services={t.services}>
                        Enable thrusters
                    </InverseSubtleToggleButton>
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
});
