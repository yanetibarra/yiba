import { Align, Side } from "asana/web/ui/layer_core/position/constants";
import { TooltipAnchor, type TooltipAnchorProps, } from "asana/web/ui/tooltip/tooltip_anchor/tooltip_anchor";
export { Align as TooltipAnchorAlign, Side as TooltipAnchorSide };
export { LONG_SHOW_DELAY_MS, SHORT_SHOW_DELAY_MS, } from "asana/web/ui/layer_core/use_throttled_position";
export interface ConditionalTooltipAnchorProps extends TooltipAnchorProps {
    isTooltipEnabled?: boolean;
}
export const ConditionalTooltipAnchor: React.FC<ConditionalTooltipAnchorProps> = ({ isTooltipEnabled, children, ...restProps }) => {
    return isTooltipEnabled ? <TooltipAnchor {...restProps}>{children}</TooltipAnchor> : children;
};
ConditionalTooltipAnchor.displayName = "ConditionalTooltipAnchor";
