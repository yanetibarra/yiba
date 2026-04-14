import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { ThemeableInteractiveCardPresentation } from "asana/web/ui/card/internal/themeable_interactive_card_presentation";
import { CustomCheckboxButton } from "asana/web/ui/forms/checkable_inputs/custom_checkbox_button";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface CheckboxCardProps {
    ariaLabel?: string;
    ariaDescribedby?: string;
    className?: string;
    isSelected: boolean;
    isDisabled?: boolean;
    value: string;
    onChange: (event: React.FormEvent<Element>) => void;
    onClick?: (event: React.FormEvent<Element>) => void;
    children?: React.ReactNode;
    services: UiServiceSet;
}
export const CheckboxCard: React.FC<CheckboxCardProps> = ({ isSelected, isDisabled, ariaLabel, ariaDescribedby, className, value, onChange, onClick, services, children, }) => {
    const [isFocused, setIsFocused] = React.useState(false);
    return (<ThemeableInteractiveCardPresentation isSelected={isSelected} isDisabled={!!isDisabled} isFocused={isFocused} element={<CustomCheckboxButton aria-label={ariaLabel} aria-describedby={ariaDescribedby} className={withHighlightSol(cx("CheckboxCard", className))} checked={isSelected} disabled={!!isDisabled} value={value} onClick={onClick} onChange={onChange} onFocus={() => setIsFocused(true)} onBlur={() => setIsFocused(false)} services={services}>
                    {children}
                </CustomCheckboxButton>}/>);
};
CheckboxCard.displayName = "CheckboxCard";
