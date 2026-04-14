import { Border, useSolPlaygroundTuningContext, } from "asana/web/sol_playground/context/sol_playground_tuning_context";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface ThemeableCardPresentationProps {
    element: React.ReactElement<{
        className?: string;
    }>;
    isFocused?: boolean;
    isInvalid?: boolean;
}
export const ThemeableCardPresentation: React.FC<ThemeableCardPresentationProps> = props => {
    const solPlaygroundTuningContext = useSolPlaygroundTuningContext();
    return React.cloneElement(props.element, {
        className: cx({
            "ThemeableCardPresentation--isFocused": !!props.isFocused,
            "ThemeableCardPresentation--isValid": !props.isInvalid,
            "ThemeableCardPresentation--isInvalid": !!props.isInvalid,
            "ThemeableCardPresentation--playgroundBorderRadiusSoft": solPlaygroundTuningContext?.border === Border.Soft,
            "ThemeableCardPresentation--playgroundBorderRadiusSharp": solPlaygroundTuningContext?.border === Border.Sharp,
        }, "ThemeableCardPresentation", props.element.props.className),
    });
};
ThemeableCardPresentation.displayName = "ThemeableCardPresentation";
