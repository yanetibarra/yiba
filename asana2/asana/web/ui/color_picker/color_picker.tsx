import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { ScreenReaderOnly } from "asana/web/ui/a11y/screen_reader_only";
import { ColorPickerCells } from "asana/web/ui/color_picker/color_picker_cells";
import { ColorPickerLayout } from "asana/web/ui/color_picker/presentation/color_picker_layout";
import type * as ColorHelpers from "asana/web/ui/colors/color_helpers";
import { LegendBase } from "asana/web/ui/forms/checkable_inputs/legend_base";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { Heading } from "asana/web/ui/typography/heading";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface ColorPickerProps {
    className?: string;
    focusOnMount?: boolean;
    selectedColor: ColorHelpers.CustomizationColor;
    onSelectColor: (color: ColorHelpers.CustomizationColor) => void;
    subjectName: string;
    services: UiServiceSet;
}
export const LEGEND_ID = "ColorPicker-legend";
export const ColorPicker: React.FC<ColorPickerProps> = ({ className, focusOnMount = false, selectedColor, onSelectColor, subjectName, services, }) => {
    const { tx } = services.localization;
    return (<ColorPickerLayout className={withHighlightSol(cx(className, "ColorPicker"))} heading={<>
                    <ScreenReaderOnly as={LegendBase} data-testid={LEGEND_ID}>
                        {tx("Pick a color for {subjectName}", {
                subjectName,
            })}
                    </ScreenReaderOnly>
                    <Heading level="h6" color="default">
                        {tx("Color [noun]")}
                    </Heading>
                </>} cellGrid={<ColorPickerCells focusOnMount={focusOnMount} onSelectColor={onSelectColor} selectedColor={selectedColor} services={services}/>}/>);
};
ColorPicker.displayName = "ColorPicker";
