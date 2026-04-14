import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { ColorPickerRadio } from "asana/web/ui/color_picker/color_picker_radio";
import { type CustomizationColor, colorStyles, humanReadableNameForColor, } from "asana/web/ui/colors/color_helpers";
import { HStack } from "asana/web/ui/stack/h_stack";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "ColorPickerRadio",
    category: "Sol color pickers",
}, s => s.install(uiServiceSet), t => {
    example("default", () => {
        const [currentColor, setCurrentColor] = React.useState<CustomizationColor>("none");
        return (<HStack gap="spacing-4">
                    {Object.keys(colorStyles).map(colorKey => {
                const color = (colorStyles as any)[colorKey];
                const readableName = humanReadableNameForColor(color, t.services.localization, t.services.errorNotification);
                return (<ColorPickerRadio key={color} color={color} isSelected={color === currentColor} services={t.services} name="DefaultExample" aria-label={readableName} onChange={() => setCurrentColor(color)}/>);
            })}
                </HStack>);
    });
});
