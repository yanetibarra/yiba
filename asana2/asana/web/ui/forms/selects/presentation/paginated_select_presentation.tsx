import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { CircularLoadingIndicator } from "asana/web/ui/loading_indicator/circular_loading_indicator";
import { ScrollToBottomListener } from "asana/web/ui/scrollable/scroll_to_bottom_listener";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface PaginatedSelectPresentationProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
    services: UiServiceSet;
    children?: React.ReactNode;
    onLoadMore: () => void;
    isLoading: boolean;
}
export const PaginatedSelectPresentation: React.ForwardRefComponent<HTMLDivElement, PaginatedSelectPresentationProps> = React.forwardRef<HTMLDivElement, PaginatedSelectPresentationProps>(({ className, children, services, onLoadMore, isLoading, ...domProps }, ref) => {
    return (<div className={withHighlightSol(cx("PaginatedSelectPresentation", className), {
            type: "buildingBlock",
        })} ref={ref} {...domProps}>
                <ScrollToBottomListener className="PaginatedSelectPresentation-scrollable" onScrollToBottom={onLoadMore} loggingContext={{
            location: "PaginatedMenuStructure",
        }} services={services}>
                    {children}
                    {isLoading ? (<CircularLoadingIndicator className="PaginatedSelectPresentation-loadingIndicator" services={services}/>) : null}
                </ScrollToBottomListener>
            </div>);
});
PaginatedSelectPresentation.displayName = "PaginatedSelectPresentation";
