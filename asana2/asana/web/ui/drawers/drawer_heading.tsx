import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type { DrawerState } from "asana/web/ui/drawers/state/drawer_state";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { OverflowTooltipAnchor } from "asana/web/ui/tooltip/overflow/overflow_tooltip_anchor";
import { Heading } from "asana/web/ui/typography/heading";
import { useMergedRefs } from "asana/web/ui/util/merge_refs";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface DrawerHeadingProps extends Omit<React.HTMLAttributes<HTMLHeadingElement>, "color"> {
    children: string;
    state: DrawerState;
    services: UiServiceSet;
    className?: string;
}
export const DrawerHeading: React.ForwardRefComponent<HTMLHeadingElement, DrawerHeadingProps> = pureComponent(React.forwardRef<HTMLHeadingElement, DrawerHeadingProps>((props, ref) => {
    const { children, state, services, className, ...domProps } = props;
    const ownRef = React.useRef<HTMLHeadingElement>(null);
    const isOpen = state.open;
    React.useEffect(() => {
        if (isOpen && !state.disableHeadingAutoFocus) {
            ownRef.current?.focus({ preventScroll: true });
        }
    }, [isOpen, state.disableHeadingAutoFocus]);
    const mergedRef = useMergedRefs(ownRef, ref);
    return (<OverflowTooltipAnchor tooltipContents={children} services={services}>
                    <Heading as="h2" level="h4" id={state.headingId} tabIndex={-1} ref={mergedRef} className={withHighlightSol(className, { type: "buildingBlock" })} overflow="truncate" {...domProps}>
                        {children}
                    </Heading>
                </OverflowTooltipAnchor>);
}));
DrawerHeading.displayName = "DrawerHeading";
