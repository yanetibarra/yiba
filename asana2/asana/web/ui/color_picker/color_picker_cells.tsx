import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { ColorPickerRadio } from "asana/web/ui/color_picker/color_picker_radio";
import { ColorPickerCellsLayout } from "asana/web/ui/color_picker/presentation/color_picker_cells_layout";
import * as ColorHelpers from "asana/web/ui/colors/color_helpers";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import React from "react";
const COLORS: ReadonlyArray<ColorHelpers.CustomizationColor> = Object.values(ColorHelpers.colorStyles);
export interface ColorPickerCellsProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
    onSelectColor: (color: ColorHelpers.CustomizationColor) => void;
    selectedColor: ColorHelpers.CustomizationColor;
    services: UiServiceSet;
    focusOnMount?: boolean;
}
export const ColorPickerCells: React.FC<ColorPickerCellsProps> = ({ className, focusOnMount = false, onSelectColor, selectedColor, services, }) => {
    const groupId = React.useId();
    const selectedRadioRef = React.useRef<HTMLInputElement>(null);
    React.useEffect(() => {
        if (focusOnMount) {
            selectedRadioRef.current?.focus();
        }
    }, [focusOnMount]);
    const renderColorCell = React.useCallback((color: ColorHelpers.CustomizationColor) => (<ColorPickerRadio key={color} color={color} name={groupId} onChange={() => onSelectColor(color)} isSelected={selectedColor === color} services={services} ref={color === selectedColor ? selectedRadioRef : undefined}/>), [groupId, onSelectColor, selectedColor, services]);
    return (<ColorPickerCellsLayout className={withHighlightSol(className)} cells={COLORS.map(renderColorCell)}/>);
};
ColorPickerCells.displayName = "ColorPickerCells";
