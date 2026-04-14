import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useButtonBase } from "asana/web/ui/buttons/base/button_base";
import { ButtonSecondaryTogglePresentation } from "asana/web/ui/buttons/presentation/button_secondary_toggle_presentation";
import { ButtonThemeablePresentation } from "asana/web/ui/buttons/presentation/button_themeable_presentation";
import type { ButtonThemeablePresentationSize } from "asana/web/ui/buttons/presentation/button_themeable_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { Tooltip } from "asana/web/ui/tooltip/tooltip";
import { TooltipAnchor } from "asana/web/ui/tooltip/tooltip_anchor/tooltip_anchor";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface ButtonRadioProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
    children: React.ReactNode;
    isStretched: boolean;
    isSelected: boolean;
    isDisabled?: boolean;
    isInverse?: boolean;
    size?: ButtonThemeablePresentationSize;
    disabledTooltipText?: string;
    onClick: () => void;
    services: UiServiceSet;
}
export const ButtonRadio: React.ForwardRefComponent<HTMLDivElement, ButtonRadioProps> = React.forwardRef<HTMLDivElement, ButtonRadioProps>((props, ref) => {
    const { isDisabled, disabledTooltipText, services } = props;
    return isDisabled && disabledTooltipText ? (<TooltipAnchor layer={<Tooltip services={services}>{disabledTooltipText}</Tooltip>} services={services}>
                <ButtonRadioInner {...props} ref={ref}/>
            </TooltipAnchor>) : (<ButtonRadioInner {...props} ref={ref}/>);
});
ButtonRadio.displayName = "ButtonRadio";
const ButtonRadioInner: React.ForwardRefComponent<HTMLDivElement, ButtonRadioProps> = React.forwardRef<HTMLDivElement, ButtonRadioProps>(({ className, children, isStretched, isSelected, isDisabled, isInverse, size, disabledTooltipText, onClick, services, ...domProps }, ref) => {
    const buttonBaseProps = useButtonBase({
        role: "radio",
        isDisabled,
        "aria-checked": isSelected,
        ref,
        onClick,
        services,
        ...domProps,
    });
    return isInverse ? (<ButtonThemeablePresentation className={withHighlightSol(cx({
            "ButtonRadio--wide": isStretched,
            "ButtonRadio--isSelected": isSelected,
            "ButtonRadio--isNotSelected": !isSelected,
        }, "ButtonRadio", "ButtonRadio--isInverse", className))} isDisabled={isDisabled} size={size} services={services} {...buttonBaseProps}>
                    {children}
                </ButtonThemeablePresentation>) : (<ButtonSecondaryTogglePresentation isPressed={isSelected} className={withHighlightSol(cx({
            "ButtonRadio--wide": isStretched,
        }, "ButtonRadio", className))} role="radio" aria-checked={isSelected} isDisabled={isDisabled} size={size} services={services} {...buttonBaseProps}>
                    {children}
                </ButtonSecondaryTogglePresentation>);
});
