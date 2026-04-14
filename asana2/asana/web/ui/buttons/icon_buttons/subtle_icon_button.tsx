import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useButtonBase } from "asana/web/ui/buttons/base/button_base";
import { ButtonSubtleIconPresentation } from "asana/web/ui/buttons/presentation/button_subtle_icon_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { Tooltip } from "asana/web/ui/tooltip/tooltip";
import { TooltipAnchor, SHORT_SHOW_DELAY_MS, } from "asana/web/ui/tooltip/tooltip_anchor/tooltip_anchor";
import { useTooltipAnchorContext } from "asana/web/ui/tooltip/tooltip_anchor_context/tooltip_anchor_context";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export type SubtleIconButtonSize = "small" | "medium" | "large";
export type SubtleIconButtonIcon = React.ReactElement<{
    className?: string;
}>;
export interface SubtleIconButtonProps extends React.HTMLAttributes<HTMLDivElement> {
    "aria-label": string;
    icon: SubtleIconButtonIcon;
    isDisabled?: boolean;
    isInverse?: boolean;
    size?: SubtleIconButtonSize;
    services: UiServiceSet;
}
export const SubtleIconButton: React.ForwardRefComponent<HTMLDivElement, SubtleIconButtonProps> = pureComponent(React.forwardRef((props, ref) => {
    const isTooltipAnchorContext = useTooltipAnchorContext();
    const shouldRenderTooltip = !isTooltipAnchorContext && props["aria-label"].length > 0;
    if (!shouldRenderTooltip) {
        return <SubtleIconButtonInner {...props} ref={ref}/>;
    }
    return (<TooltipAnchor delayShowMs={SHORT_SHOW_DELAY_MS} type="label" layer={<Tooltip services={props.services}>{props["aria-label"]}</Tooltip>} services={props.services}>
                    <SubtleIconButtonInner {...props} ref={ref}/>
                </TooltipAnchor>);
}));
SubtleIconButton.displayName = "SubtleIconButton";
const SubtleIconButtonInner: React.ForwardRefComponent<HTMLDivElement, SubtleIconButtonProps> = pureComponent(React.forwardRef(({ icon, isDisabled, isInverse, size, className, services, ...domProps }, ref) => {
    const buttonBase = useButtonBase({
        ...domProps,
        services,
        isDisabled,
        ref,
    });
    return (<ButtonSubtleIconPresentation {...buttonBase} className={withHighlightSol(className)} icon={icon} isInverse={isInverse} isDisabled={isDisabled} isExpanded={!!domProps["aria-expanded"]} size={size} services={services}/>);
}));
