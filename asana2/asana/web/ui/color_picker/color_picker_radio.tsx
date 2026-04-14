import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { ScreenReaderOnly } from "asana/web/ui/a11y/screen_reader_only";
import { ColorPickerCellPresentation } from "asana/web/ui/color_picker/presentation/color_picker_cell_presentation";
import { type CustomizationColor, humanReadableNameForColor, } from "asana/web/ui/colors/color_helpers";
import { RadioBase, type RadioBaseProps } from "asana/web/ui/forms/checkable_inputs/radio_base";
import { useLabelBase } from "asana/web/ui/forms/label/label_base";
import { cx } from "asana/web/ui/util/class_names";
import { useFocusWithin } from "asana/web/ui/util/focus_within/use_focus_within";
import { mergeRefs } from "asana/web/ui/util/merge_refs";
import { useUniqueId } from "asana/web/ui/util/unique_id";
import { forwardRef, type ForwardRefComponent } from "react";
export interface ColorPickerRadioProps extends Omit<RadioBaseProps, "checked"> {
    className?: string;
    color: CustomizationColor;
    isSelected: boolean;
    services: UiServiceSet;
}
type ColorPickerRadioComponent = ForwardRefComponent<HTMLInputElement, ColorPickerRadioProps>;
export const ColorPickerRadio: ColorPickerRadioComponent = forwardRef<HTMLInputElement, ColorPickerRadioProps>(({ className, color, isSelected, services, ...domProps }, ref) => {
    const radioId = useUniqueId();
    const labelProps = useLabelBase({
        htmlFor: radioId,
        services,
        "aria-label": humanReadableNameForColor(color, services.localization, services.errorNotification),
    });
    const { isFocusedWithin, ref: focusWithinRef } = useFocusWithin<HTMLInputElement>(services);
    return (<div className={cx(className, "ColorPickerRadio")}>
            <ColorPickerCellPresentation {...labelProps} as="label" services={services} color={color} isSelected={isSelected} isFocused={isFocusedWithin} isInteractive/>
            <ScreenReaderOnly {...domProps} as={RadioBase} id={radioId} services={services} checked={isSelected} ref={mergeRefs([ref, focusWithinRef])}/>
        </div>);
});
ColorPickerCellPresentation.displayName = "ColorPickerRadio";
