import { ThemeableCardPresentation } from "asana/web/ui/card/internal/themeable_card_presentation";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface ThemeableInteractiveCardPresentationProps {
    isSelected: boolean;
    isDisabled: boolean;
    isActive?: boolean;
    isFocused?: boolean;
    isInvalid?: boolean;
    element: React.ReactElement<{
        className?: string;
    }>;
}
export const ThemeableInteractiveCardPresentation: React.FC<ThemeableInteractiveCardPresentationProps> = props => {
    return (<ThemeableCardPresentation element={React.cloneElement(props.element, {
            className: cx({
                "ThemeableInteractiveCardPresentation--isNotSelected": !props.isSelected,
                "ThemeableInteractiveCardPresentation--isSelected": props.isSelected,
                "ThemeableInteractiveCardPresentation--isEnabled": !props.isDisabled,
                "ThemeableInteractiveCardPresentation--isDisabled": props.isDisabled,
                "ThemeableInteractiveCardPresentation--isFocused": !!props.isFocused,
                "ThemeableInteractiveCardPresentation--isActive": !!props.isActive,
            }, "ThemeableInteractiveCardPresentation", props.element.props.className),
        })} isFocused={props.isFocused} isInvalid={props.isInvalid}/>);
};
ThemeableInteractiveCardPresentation.displayName = "ThemeableInteractiveCardPresentation";
