import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { ColorPickerCellPresentation } from "asana/web/ui/color_picker/presentation/color_picker_cell_presentation";
import * as ColorHelpers from "asana/web/ui/colors/color_helpers";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "ColorPickerCellPresentation",
    category: "Sol color pickers",
}, s => s.install(uiServiceSet), t => {
    Object.keys(ColorHelpers.colorStyles).map(colorKey => {
        const color = (ColorHelpers.colorStyles as any)[colorKey];
        suite(`color: ${colorKey}`, () => {
            example("unchecked", () => {
                return (<ColorPickerCellPresentation color={color} isSelected={false} isFocused={false} isInteractive services={t.services}/>);
            });
            example("checked", () => {
                return (<ColorPickerCellPresentation color={color} isSelected isFocused={false} isInteractive services={t.services}/>);
            });
            example("focused & checked", () => {
                return (<ColorPickerCellPresentation color={color} isSelected isFocused isInteractive services={t.services}/>);
            });
            example("non-interactive", () => {
                return (<ColorPickerCellPresentation color={color} isSelected={false} isFocused={false} services={t.services}/>);
            });
            example("non-interactive, focused & checked", () => {
                return (<ColorPickerCellPresentation color={color} isSelected={false} isFocused isInteractive={false} services={t.services}/>);
            });
        });
    });
});
