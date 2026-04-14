import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type DeprecatedColorPickerSize, DeprecatedColorPicker, } from "asana/web/ui/color_picker/deprecated/deprecated_color_picker";
import * as ColorHelpers from "asana/web/ui/colors/color_helpers";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
examplesSuite({
    name: "DeprecatedColorPicker",
    category: "Sol color pickers",
}, s => s.install(uiServiceSet), t => {
    function render(size?: DeprecatedColorPickerSize) {
        return [
            ColorHelpers.colorStyles.Orange,
            ColorHelpers.colorStyles.Purple,
            ColorHelpers.colorStyles.None,
        ].forEach(colorStatus => {
            Object.values(ColorHelpers.colorModes).forEach(colorMode => {
                const sizeString = size ? size : "default";
                example(`${colorStatus} - ${colorMode} - ${sizeString}`, () => {
                    return (<DeprecatedColorPicker selectedColor={colorStatus} onSelectColor={Functions.noop} subjectName="test project" services={t.services} size={size}/>);
                });
            });
        });
    }
    suite("default", () => {
        render();
    });
    suite("large", () => {
        render("large");
    });
});
