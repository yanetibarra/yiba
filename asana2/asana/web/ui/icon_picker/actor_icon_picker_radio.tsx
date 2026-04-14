import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { ScreenReaderOnly } from "asana/web/ui/a11y/screen_reader_only";
import type { CustomizationColor } from "asana/web/ui/colors/color_helpers";
import { RadioBase, type RadioBaseProps } from "asana/web/ui/forms/checkable_inputs/radio_base";
import { useLabelBase } from "asana/web/ui/forms/label/label_base";
import { IconPickerCellPresentation } from "asana/web/ui/icon_picker/icon_picker_cell_presentation";
import { cx } from "asana/web/ui/util/class_names";
import { useFocusWithin } from "asana/web/ui/util/focus_within/use_focus_within";
import { useUniqueId } from "asana/web/ui/util/unique_id";
export interface ActorIconPickerRadioProps extends Omit<RadioBaseProps, "checked"> {
    className?: string;
    color: CustomizationColor;
    isSelected: boolean;
    "aria-label": string;
    children: React.ReactNode;
    services: UiServiceSet;
}
export const ActorIconPickerRadio: React.FC<ActorIconPickerRadioProps> = ({ className, color, isSelected, "aria-label": ariaLabel, children, services, ...domProps }) => {
    const radioId = useUniqueId();
    const { isFocusedWithin, ref } = useFocusWithin<HTMLInputElement>(services);
    const { children: omittedChildren, ...labelProps } = useLabelBase({
        htmlFor: radioId,
        services,
        "aria-label": ariaLabel,
    });
    return (<div className={cx(className, "ActorIconPickerRadio")}>
            <IconPickerCellPresentation {...labelProps} as="label" services={services} color={color} isSelected={isSelected} isFocused={isFocusedWithin} shape="circle">
                {children}
            </IconPickerCellPresentation>
            <ScreenReaderOnly {...domProps} as={RadioBase} id={radioId} services={services} checked={isSelected} ref={ref}/>
        </div>);
};
ActorIconPickerRadio.displayName = "ActorIconPickerRadio";
