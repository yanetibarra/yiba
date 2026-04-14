import { type ButtonBaseProps, useButtonBase } from "asana/web/ui/buttons/base/button_base";
import type { ButtonElement } from "asana/web/ui/buttons/interfaces/button_prop_types";
import { type IconButtonThemeablePresentationSize, IconButtonThemeablePresentation, } from "asana/web/ui/buttons/presentation/icon_button_themeable_presentation";
import { Tooltip } from "asana/web/ui/tooltip/tooltip";
import { TooltipAnchor, SHORT_SHOW_DELAY_MS, } from "asana/web/ui/tooltip/tooltip_anchor/tooltip_anchor";
import { useTooltipAnchorContext } from "asana/web/ui/tooltip/tooltip_anchor_context/tooltip_anchor_context";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export type ThemeableIconButtonSize = IconButtonThemeablePresentationSize;
export type ThemeableIconButtonIcon = React.ReactElement<{
    className?: string;
}>;
const InnerThemeableIconButton = React.forwardRef<ButtonElement, ThemeableIconButtonProps>(({ isDisabled, icon, size, services, ...domProps }, ref) => {
    const buttonBaseProps = useButtonBase({
        ...domProps,
        services,
        isDisabled,
        ref,
    });
    const isExpanded = buttonBaseProps["aria-expanded"] === true ||
        buttonBaseProps["aria-expanded"] === "true";
    return (<IconButtonThemeablePresentation {...buttonBaseProps} isExpanded={isExpanded} isDisabled={isDisabled} icon={icon} size={size} services={services}/>);
});
export interface ThemeableIconButtonProps extends ButtonBaseProps {
    "aria-label": NonNullable<ButtonBaseProps["aria-label"]>;
    "aria-expanded"?: ButtonBaseProps["aria-expanded"];
    className?: string;
    isDisabled?: boolean;
    icon: ThemeableIconButtonIcon;
    size?: ThemeableIconButtonSize;
}
export const ThemeableIconButton: React.ForwardRefComponent<ButtonElement, ThemeableIconButtonProps> = pureComponent(React.forwardRef<ButtonElement, ThemeableIconButtonProps>((props, ref) => {
    const isTooltipAnchorContext = useTooltipAnchorContext();
    const shouldRenderTooltip = !isTooltipAnchorContext && props["aria-label"].length > 0;
    if (!shouldRenderTooltip) {
        return <InnerThemeableIconButton ref={ref} {...props}/>;
    }
    return (<TooltipAnchor delayShowMs={SHORT_SHOW_DELAY_MS} type="label" layer={<Tooltip services={props.services}>{props["aria-label"]}</Tooltip>} services={props.services}>
                <InnerThemeableIconButton ref={ref} {...props}/>
            </TooltipAnchor>);
}));
ThemeableIconButton.displayName = "ThemeableIconButton";
