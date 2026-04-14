import { PotIcons } from "asana/web/pot_icons/pot_icons";
import { ProjectPersonalizationIcon, type ProjectPersonalizationIconProps, } from "asana/web/sol/icons/project_personalization/project_personalization_icon";
import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import * as ColorHelpers from "asana/web/ui/colors/color_helpers";
import { IconPickerCellPresentation, IconPickerCellPresentationShapes, } from "asana/web/ui/icon_picker/icon_picker_cell_presentation";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "IconPickerCellPresentation",
    category: "Sol icon pickers",
}, s => s.install(uiServiceSet), t => {
    const SampleIcon = (overrideProps: Partial<ProjectPersonalizationIconProps> = {}) => (<ProjectPersonalizationIcon iconType={PotIcons.Timeline} color={ColorHelpers.colorStyles.None} customizationIconDimension="24" services={t.services} {...overrideProps}/>);
    IconPickerCellPresentationShapes.forEach(shape => {
        Object.keys(ColorHelpers.colorStyles).map(colorKey => {
            const color = (ColorHelpers.colorStyles as any)[colorKey];
            suite(`shape: "${shape}", color: "${colorKey}"`, () => {
                example("unselected", () => {
                    return (<IconPickerCellPresentation color={color} isSelected={false} isFocused={false} services={t.services} shape={shape}>
                                <SampleIcon />
                            </IconPickerCellPresentation>);
                });
                example("selected", () => {
                    return (<IconPickerCellPresentation color={color} isSelected isFocused={false} services={t.services} shape={shape}>
                                <SampleIcon />
                            </IconPickerCellPresentation>);
                });
                example("focused & selected", () => {
                    return (<IconPickerCellPresentation color={color} isSelected isFocused services={t.services} shape={shape}>
                                <SampleIcon />
                            </IconPickerCellPresentation>);
                });
            });
        });
    });
});
