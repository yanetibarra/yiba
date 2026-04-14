import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesAs, TypesOptions } from "asana/web/ui/base/types";
import { type CustomizationColor, styleNameForColor } from "asana/web/ui/colors/color_helpers";
import { CheckMiniIcon } from "asana/web/ui/icons/check_mini_icon";
import { HStack } from "asana/web/ui/stack/h_stack";
import { cx } from "asana/web/ui/util/class_names";
interface ColorPickerCellPresentationProps<T extends TypesAs = "div"> extends TypesOptions<T> {
    color: CustomizationColor;
    isSelected: boolean;
    isFocused: boolean;
    isInteractive?: boolean;
    services: UiServiceSet;
    size?: "16" | "20";
}
export const ColorPickerCellPresentation: Types<ColorPickerCellPresentationProps<"div">> = createComponent<ColorPickerCellPresentationProps>(({ color, isSelected, isFocused, isInteractive = false, services, size = "20", ...domProps }) => {
    return (<HStack align="center" justify="center" className={cx("ColorPickerCellPresentation", `ColorPickerCellPresentation-color${styleNameForColor(color)}`, `ColorPickerCellPresentation--size${size}`, {
            "ColorPickerCellPresentation--focused": isFocused,
            "ColorPickerCellPresentation--interactive": isInteractive,
        })} {...domProps}>
                    {isSelected && <CheckMiniIcon />}
                </HStack>);
});
ColorPickerCellPresentation.displayName = "ColorPickerCellPresentation";
