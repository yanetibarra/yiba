import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { ColorPickerCells } from "asana/web/ui/color_picker/color_picker_cells";
import type { CustomizationColor } from "asana/web/ui/colors/color_helpers";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "ColorPickerCells",
    category: "Sol color pickers",
}, s => s.install(uiServiceSet), t => {
    example("default", () => {
        const [selectedColor, setSelectedColor] = React.useState<CustomizationColor>("none");
        return (<ColorPickerCells selectedColor={selectedColor} onSelectColor={setSelectedColor} services={t.services}/>);
    });
});
