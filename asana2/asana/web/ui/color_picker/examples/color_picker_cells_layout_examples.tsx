import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { ColorPickerCellsLayout } from "asana/web/ui/color_picker/presentation/color_picker_cells_layout";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "ColorPickerCellsLayout",
    category: "Sol color pickers",
}, s => s.install(uiServiceSet), () => {
    example("template", () => {
        return (<ColorPickerCellsLayout className="ColorPickerCellsLayoutExamples" cells={Array.from({ length: 16 }, (_, i) => (<div key={i} className="ColorPickerCellsLayoutExamples-templateSlot"/>))}/>);
    });
});
