import { ThemeableInteractiveCardPresentation } from "asana/web/ui/card/internal/themeable_interactive_card_presentation";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface ThemeableDraggableCardPresentationProps {
    element: React.ReactElement<{
        className?: string;
    }>;
    isSelected: boolean;
    isDisabled: boolean;
    isDropZone: boolean;
    isDragPreview: boolean;
    isDragging: boolean;
    isClickable: boolean;
    isActive?: boolean;
}
export const ThemeableDraggableCardPresentation: React.FC<ThemeableDraggableCardPresentationProps> = props => {
    return (<ThemeableInteractiveCardPresentation isSelected={props.isSelected} isDisabled={!!props.isDisabled} isActive={props.isActive} element={React.cloneElement(props.element, {
            className: cx({
                "ThemeableDraggableCardPresentation--isDragPreview": props.isDragPreview,
                "ThemeableDraggableCardPresentation--isDropZone": props.isDropZone,
                "ThemeableDraggableCardPresentation--isDragging": props.isDragging,
                "ThemeableDraggableCardPresentation--isClickable": props.isClickable,
                "ThemeableDraggableCardPresentation--isNotClickable": !props.isClickable,
                "ThemeableDraggableCardPresentation--default": !props.isDragPreview && !props.isDropZone && !props.isDragging,
            }, "ThemeableDraggableCardPresentation", props.element.props.className),
        })}/>);
};
ThemeableDraggableCardPresentation.displayName = "ThemeableDraggableCardPresentation";
