import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { BreadcrumbBase } from "asana/web/ui/breadcrumb/base/breadcrumb_base";
import { ChevronRightMiniIcon } from "asana/web/ui/icons/mini_icons";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { InlineText } from "asana/web/ui/typography/inline_text";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export type BreadcrumbDividerSpacing = "default" | "compact";
export interface BreadcrumbProps {
    className?: string;
    selectedChildIndex?: number;
    dividerSpacing?: BreadcrumbDividerSpacing;
    showDivider?: boolean;
    children?: React.ReactNode;
    services: UiServiceSet;
}
export const Breadcrumb: React.FC<BreadcrumbProps> = props => {
    const selectedChildIndex = props.selectedChildIndex ?? -1;
    const dividerSpacing = props.dividerSpacing ?? "default";
    const showDivider = props.showDivider ?? true;
    const wrapSelectedChild = (child: React.ReactNode) => {
        return (<InlineText fontWeight="bold" color="default">
                {child}
            </InlineText>);
    };
    const childrenWithDividers: React.ReactNode[] = [];
    const childrenCount = React.Children.count(props.children);
    React.Children.forEach(props.children, (child, index) => {
        const isActiveChild: boolean = index === selectedChildIndex;
        childrenWithDividers.push(isActiveChild ? wrapSelectedChild(child) : child);
        if (showDivider && (childrenCount === 1 || index < childrenCount - 1)) {
            childrenWithDividers.push(<ChevronRightMiniIcon className={cx({
                    "Breadcrumb-divider--compact": dividerSpacing === "compact",
                }, "Breadcrumb-divider")} key={`${index}`}/>);
        }
    });
    return (<BreadcrumbBase className={withHighlightSol(cx("Breadcrumb", props.className))} services={props.services}>
            {childrenWithDividers}
        </BreadcrumbBase>);
};
Breadcrumb.displayName = "Breadcrumb";
