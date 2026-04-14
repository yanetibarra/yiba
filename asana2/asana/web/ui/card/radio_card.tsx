import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { ThemeableInteractiveCardPresentation } from "asana/web/ui/card/internal/themeable_interactive_card_presentation";
import { CustomRadioButton } from "asana/web/ui/forms/checkable_inputs/custom_radio_button";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface RadioCardProps {
    ariaLabel?: string;
    ariaDescribedby?: string;
    className?: string;
    isSelected: boolean;
    isDisabled?: boolean;
    name: string;
    onClick?: (event: React.FormEvent<Element>) => void;
    onCheck: (event: React.FormEvent<Element>) => void;
    onBlur?: () => void;
    onFocus?: () => void;
    onMouseEnter?: () => void;
    children?: React.ReactNode;
    services: UiServiceSet;
    labelRef?: React.RefObject<HTMLLabelElement>;
}
export const RadioCard: React.FC<RadioCardProps> = ({ ariaLabel, ariaDescribedby, className, isSelected, isDisabled, name, onClick, onCheck, onBlur: onBlurProp, onFocus: onFocusProp, onMouseEnter, services, children, labelRef, }) => {
    const [isFocused, setIsFocused] = React.useState(false);
    const onFocus = () => {
        setIsFocused(true);
        onFocusProp?.();
    };
    const onBlur = () => {
        setIsFocused(false);
        onBlurProp?.();
    };
    return (<ThemeableInteractiveCardPresentation isSelected={isSelected} isDisabled={!!isDisabled} isFocused={isFocused} element={<CustomRadioButton aria-label={ariaLabel} aria-describedby={ariaDescribedby} className={withHighlightSol(cx("RadioCard", className))} checked={isSelected} disabled={!!isDisabled} name={name} onBlur={onBlur} onChange={onCheck} onClick={onClick} onFocus={onFocus} onMouseEnter={onMouseEnter} services={services} labelRef={labelRef}>
                    {children}
                </CustomRadioButton>}/>);
};
RadioCard.displayName = "RadioCard";
