import { useButtonBase } from "asana/web/ui/buttons/base/button_base";
import type { ButtonElement } from "asana/web/ui/buttons/interfaces/button_prop_types";
import { ButtonThemeablePresentation, type ButtonThemeablePresentationProps, } from "asana/web/ui/buttons/presentation/button_themeable_presentation";
import type { IconProps } from "asana/web/ui/icons/icon";
import type { MiniIconProps } from "asana/web/ui/icons/mini_icon";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { Tooltip } from "asana/web/ui/tooltip/tooltip";
import { SHORT_SHOW_DELAY_MS, TooltipAnchor, } from "asana/web/ui/tooltip/tooltip_anchor/tooltip_anchor";
import { useTooltipAnchorContext } from "asana/web/ui/tooltip/tooltip_anchor_context/tooltip_anchor_context";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export type SubtleCountWithIconButtonSize = "small" | "medium" | "large";
export type SubtleCountWithIconButtonIconType = "regular" | "mini";
export type SubtleCountWithIconButtonProps<T extends SubtleCountWithIconButtonIconType> = Omit<ButtonThemeablePresentationProps, "children" | "icon" | "rightIcon" | "size" | "isDisabled"> & {
    iconType: SubtleCountWithIconButtonIconType;
    count: number;
    "aria-label": string | undefined;
    icon: T extends "regular" ? React.ReactElement<IconProps> : React.ReactElement<MiniIconProps>;
    iconPosition?: "left" | "right";
    size?: T extends "regular" ? Exclude<SubtleCountWithIconButtonSize, "small"> : SubtleCountWithIconButtonSize;
};
const InnerSubtleCountWithIconButton = React.forwardRef<ButtonElement, SubtleCountWithIconButtonProps<SubtleCountWithIconButtonIconType> & {
    isCountOmitted: boolean;
}>(({ icon, iconType, count, className, services, isCountOmitted, iconPosition = "right", ...domProps }, ref) => {
    const buttonBase = useButtonBase({
        ...domProps,
        services,
        ref,
    });
    return (<ButtonThemeablePresentation {...buttonBase} rightIcon={iconPosition === "right" ? icon : undefined} icon={iconPosition === "left" ? icon : undefined} className={withHighlightSol(cx({
            "SubtleCountWithIconButton--withRegularIcon": iconType === "regular",
            "SubtleCountWithIconButton--withMiniIcon": iconType === "mini",
        }, "SubtleCountWithIconButton", className))} services={services}>
                {isCountOmitted ? null : count}
            </ButtonThemeablePresentation>);
});
export const SubtleCountWithIconButton: React.ForwardRefComponent<ButtonElement, SubtleCountWithIconButtonProps<SubtleCountWithIconButtonIconType>> = React.forwardRef<ButtonElement, SubtleCountWithIconButtonProps<SubtleCountWithIconButtonIconType>>(({ icon, iconType, count, className, services, ...domProps }, ref) => {
    const hasAncestorTooltip = useTooltipAnchorContext();
    const isCountOmitted = count === 0;
    const countLabel = isCountOmitted ? count.toString() : undefined;
    const tooltipLabel = domProps["aria-label"] ?? countLabel;
    const button = (<InnerSubtleCountWithIconButton {...domProps} icon={icon} iconType={iconType} count={count} className={className} isCountOmitted={isCountOmitted} services={services} ref={ref}/>);
    return isCountOmitted && !hasAncestorTooltip ? (<TooltipAnchor services={services} layer={<Tooltip services={services}>{tooltipLabel}</Tooltip>} delayShowMs={SHORT_SHOW_DELAY_MS} type="label">
            {button}
        </TooltipAnchor>) : (button);
});
SubtleCountWithIconButton.displayName = "SubtleCountWithIconButton";
