import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { ButtonSecondaryTogglePresentation, type ButtonSecondaryTogglePresentationSize, } from "asana/web/ui/buttons/presentation/button_secondary_toggle_presentation";
import { useCheckboxBase, type CheckboxBaseProps, } from "asana/web/ui/forms/checkable_inputs/checkbox_base";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface ButtonCheckboxProps extends CheckboxBaseProps<"div"> {
    checked: boolean;
    onClick: () => void;
    label: React.ReactNode;
    services: UiServiceSet;
    className?: string;
    isDisabled?: boolean;
    size?: ButtonSecondaryTogglePresentationSize;
}
export const ButtonCheckbox: React.ForwardRefComponent<HTMLDivElement, ButtonCheckboxProps> = React.forwardRef<HTMLDivElement, ButtonCheckboxProps>(({ checked, onClick, label, services, className, isDisabled, ...otherDomProps }, ref) => {
    const checkboxProps = useCheckboxBase({
        ...otherDomProps,
        as: "div",
        disabled: isDisabled,
        services,
        checked,
        onClick,
        ref,
    });
    return (<ButtonSecondaryTogglePresentation {...checkboxProps} className={withHighlightSol(cx("ButtonCheckbox", className))} isPressed={checked} isDisabled={isDisabled} services={services}>
                    {label}
                </ButtonSecondaryTogglePresentation>);
});
ButtonCheckbox.displayName = "ButtonCheckbox";
