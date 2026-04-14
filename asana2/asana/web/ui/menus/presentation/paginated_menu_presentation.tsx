import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { Base } from "asana/web/ui/base/base";
import { CircularLoadingIndicator } from "asana/web/ui/loading_indicator/circular_loading_indicator";
import { ScrollToBottomListener } from "asana/web/ui/scrollable/scroll_to_bottom_listener";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface PaginatedMenuPresentationProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
    services: UiServiceSet;
    children?: React.ReactNode;
    onScrollToBottom: () => void;
    isLoading: boolean;
}
export const PaginatedMenuPresentation: React.ForwardRefComponent<HTMLDivElement, PaginatedMenuPresentationProps> = React.forwardRef<HTMLDivElement, PaginatedMenuPresentationProps>(({ className, children, services, onScrollToBottom, isLoading, ...domProps }, ref) => {
    return (<Base as="div" className={withHighlightSol(cx("PaginatedMenuPresentation", className), {
            type: "buildingBlock",
        })} ref={ref} {...domProps}>
                <ScrollToBottomListener className="PaginatedMenuPresentation-scrollable" onScrollToBottom={onScrollToBottom} loggingContext={{
            location: "PaginatedMenuStructure",
        }} services={services}>
                    {children}
                    {isLoading ? (<CircularLoadingIndicator className="PaginatedMenuPresentation-loadingIndicator" services={services}/>) : null}
                </ScrollToBottomListener>
            </Base>);
});
PaginatedMenuPresentation.displayName = "PaginatedMenuPresentation";
