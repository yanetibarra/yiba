import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useButtonBase } from "asana/web/ui/buttons/base/button_base";
import { ButtonSegmentPresentation, type ButtonSegmentPresentationSize, } from "asana/web/ui/segmented_control/presentation/button_segment_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { Tooltip } from "asana/web/ui/tooltip/tooltip";
import { TooltipAnchor } from "asana/web/ui/tooltip/tooltip_anchor/tooltip_anchor";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface SegmentButtonRadioProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
    children?: React.ReactNode;
    isSelected: boolean;
    isDisabled?: boolean;
    isStretched?: boolean;
    disabledTooltipText?: string;
    onClick: () => void;
    services: UiServiceSet;
    icon?: React.ReactElement<{
        className?: string;
    }>;
    size?: ButtonSegmentPresentationSize;
}
export const SegmentButtonRadio: React.ForwardRefExoticComponent<SegmentButtonRadioProps & React.RefAttributes<HTMLDivElement>> = React.forwardRef<HTMLDivElement, SegmentButtonRadioProps>((props, ref) => {
    const { isDisabled, disabledTooltipText, services } = props;
    return isDisabled && disabledTooltipText ? (<TooltipAnchor layer={<Tooltip services={services}>{disabledTooltipText}</Tooltip>} services={services}>
            <SegmentButtonRadioInner {...props} ref={ref}/>
        </TooltipAnchor>) : (<SegmentButtonRadioInner {...props} ref={ref}/>);
});
SegmentButtonRadio.displayName = "SegmentButtonRadio";
const SegmentButtonRadioInner: React.ForwardRefExoticComponent<SegmentButtonRadioProps & React.RefAttributes<HTMLDivElement>> = React.forwardRef<HTMLDivElement, SegmentButtonRadioProps>(({ className, isSelected, isDisabled, isStretched, disabledTooltipText, onClick, services, children, icon, size, ...domProps }, ref) => {
    const buttonBaseProps = useButtonBase({
        role: "radio",
        isDisabled,
        "aria-checked": isSelected,
        onClick,
        services,
        ref,
        ...domProps,
    });
    return (<ButtonSegmentPresentation {...buttonBaseProps} className={withHighlightSol(cx("SegmentButtonRadio", className, {
            "SegmentButtonRadio--stretched": isStretched,
        }))} services={services} isSelected={isSelected} isDisabled={isDisabled} icon={icon} size={size}>
                {children}
            </ButtonSegmentPresentation>);
});
