import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { OverflowTooltipAnchor } from "asana/web/ui/tooltip/overflow/overflow_tooltip_anchor";
import { type HeadingAlign, Heading } from "asana/web/ui/typography/heading";
import React from "react";
export interface ModalHeadingWithOverflowProps {
    align?: HeadingAlign;
    id: string;
    children: React.ReactNode;
    services: UiServiceSet;
}
export const ModalHeadingWithOverflow: React.ForwardRefComponent<HTMLHeadingElement, ModalHeadingWithOverflowProps> = React.forwardRef<HTMLHeadingElement, ModalHeadingWithOverflowProps>(({ children, align, id, services }, ref) => {
    return (<OverflowTooltipAnchor tooltipContents={children} services={services}>
                <Heading className={withHighlightSol("")} align={align} as="h2" level="h4" id={id} overflow="truncate" tabIndex={-1} ref={ref}>
                    {children}
                </Heading>
            </OverflowTooltipAnchor>);
});
ModalHeadingWithOverflow.displayName = "ModalHeadingWithOverflow";
