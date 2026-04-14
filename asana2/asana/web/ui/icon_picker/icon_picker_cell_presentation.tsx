import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesAs, TypesOptions } from "asana/web/ui/base/types";
import { type CustomizationColor, styleNameForColor } from "asana/web/ui/colors/color_helpers";
import { HStack } from "asana/web/ui/stack/h_stack";
import { cx } from "asana/web/ui/util/class_names";
export const IconPickerCellPresentationShapes = ["circle", "squircle"] as const;
export type IconPickerCellPresentationShape = (typeof IconPickerCellPresentationShapes)[number];
interface IconPickerCellPresentationProps<T extends TypesAs = "div"> extends TypesOptions<T> {
    color: CustomizationColor;
    isSelected: boolean;
    isFocused: boolean;
    shape: IconPickerCellPresentationShape;
    children: React.ReactNode;
    services: UiServiceSet;
}
export const IconPickerCellPresentation: Types<IconPickerCellPresentationProps<"div">> = createComponent<IconPickerCellPresentationProps>(({ color, isSelected, isFocused, shape, children, services, ...domProps }) => {
    return (<HStack align="center" justify="center" className={cx("IconPickerCellPresentation", `IconPickerCellPresentation--${shape}`, {
            "IconPickerCellPresentation--focused": isFocused,
            [`IconPickerCellPresentation-color${styleNameForColor(color)}`]: isSelected,
        })} {...domProps}>
                    {children}
                </HStack>);
});
IconPickerCellPresentation.displayName = "IconPickerCellPresentation";
