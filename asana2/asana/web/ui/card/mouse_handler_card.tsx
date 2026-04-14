import type { ButtonElement } from "asana/web/ui/buttons/interfaces/button_prop_types";
import { ThemeableInteractiveCardPresentation } from "asana/web/ui/card/internal/themeable_interactive_card_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface MouseHandlerCardProps {
    id?: string;
    className?: string;
    isDisabled?: boolean;
    isActive?: boolean;
    isInvalid?: boolean;
    isSelected?: boolean;
    onClick?: React.ReactEventHandler;
    "aria-label"?: string;
    "aria-describedby"?: string;
    "aria-labelledby"?: string;
    children?: React.ReactNode | React.ReactNode[];
}
export const MouseHandlerCard: React.ForwardRefComponent<ButtonElement, React.PropsWithChildren<MouseHandlerCardProps>> = React.forwardRef<ButtonElement, React.PropsWithChildren<MouseHandlerCardProps>>((props, ref) => {
    return (<ThemeableInteractiveCardPresentation isSelected={!!props.isSelected} isDisabled={!!props.isDisabled} isActive={!!props.isActive} isInvalid={props.isInvalid} element={<div id={props.id} className={withHighlightSol(cx("MouseHandlerCard", props.className))} onClick={props.isDisabled ? undefined : props.onClick} aria-describedby={props["aria-describedby"]} aria-label={props["aria-label"]} aria-labelledby={props["aria-labelledby"]} ref={ref}>
                        {props.children}
                    </div>}/>);
});
MouseHandlerCard.displayName = "MouseHandlerCard";
