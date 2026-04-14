import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { Side, DecoupledOverflowTooltipAnchor, } from "asana/web/ui/tooltip/overflow/decoupled_overflow_tooltip_anchor";
import { Tooltip } from "asana/web/ui/tooltip/tooltip";
import { mergeRefs } from "asana/web/ui/util/merge_refs";
import React from "react";
export { Side };
type Children = React.ReactElement<React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>> & React.RefAttributes<HTMLElement>;
export interface OverflowTooltipAnchorProps {
    tooltipContents: React.ReactNode;
    children: Children;
    services: UiServiceSet;
    side?: Side;
    delayShowMs?: number;
}
export const OverflowTooltipAnchor: React.FC<OverflowTooltipAnchorProps> = ({ tooltipContents, children, services, side, delayShowMs, }: OverflowTooltipAnchorProps) => {
    return (<DecoupledOverflowTooltipAnchor delayShowMs={delayShowMs} services={services} side={side ?? Side.Above} renderChildren={overflowTooltipSourceRef => {
            return React.cloneElement(children, {
                ref: mergeRefs([overflowTooltipSourceRef, children.ref]),
            });
        }} layer={<Tooltip services={services}>{tooltipContents}</Tooltip>}/>);
};
OverflowTooltipAnchor.displayName = "OverflowTooltipAnchor";
