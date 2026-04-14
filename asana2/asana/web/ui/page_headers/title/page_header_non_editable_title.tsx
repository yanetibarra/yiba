import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { OverflowTooltipAnchor } from "asana/web/ui/tooltip/overflow/overflow_tooltip_anchor";
import { Heading, type HeadingProps } from "asana/web/ui/typography/heading";
import cx from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface PageHeaderNonEditableTitleProps extends Omit<HeadingProps, "title" | "level" | "children"> {
    level?: HeadingProps["level"];
    className?: string;
    services: UiServiceSet;
    id?: string;
    title: string;
}
export const PageHeaderNonEditableTitle: React.ForwardRefComponent<HTMLHeadingElement, PageHeaderNonEditableTitleProps> = pureComponent(React.forwardRef<HTMLHeadingElement, PageHeaderNonEditableTitleProps>(({ className, services, title, id, level, ...otherProps }, ref) => {
    return (<OverflowTooltipAnchor tooltipContents={title} delayShowMs={100} services={services}>
                    <Heading {...otherProps} className={withHighlightSol(cx(className, "PageHeaderNonEditableTitle"), {
            type: "core",
        })} ref={ref} id={id} as="h1" level={level ?? "h4"} overflow="truncate">
                        {title}
                    </Heading>
                </OverflowTooltipAnchor>);
}));
PageHeaderNonEditableTitle.displayName = "PageHeaderNonEditableTitle";
