import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { CircularLoadingIndicatorPresentation, CircularLoadingIndicatorCircle, type CircularLoadingIndicatorPresentationSize, CircularLoadingIndicatorSpinner, CircularLoadingIndicatorTrack, } from "asana/web/ui/loading_indicator/circular_loading_indicator_presentation";
import { IndeterminateLoadingIndicatorBase } from "asana/web/ui/loading_indicator/indeterminate_loading_indicator_base";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export type CircularIndeterminateLoadingIndicatorSize = CircularLoadingIndicatorPresentationSize;
export interface CircularIndeterminateLoadingIndicatorProps {
    services: UiServiceSet;
    className?: string;
    size?: CircularLoadingIndicatorPresentationSize;
    hiddenScreenReaderText?: string;
}
export const CircularIndeterminateLoadingIndicator: React.FC<CircularIndeterminateLoadingIndicatorProps> = ({ className, size = "medium", hiddenScreenReaderText, services, }: CircularIndeterminateLoadingIndicatorProps) => {
    return (<IndeterminateLoadingIndicatorBase as={CircularLoadingIndicatorPresentation} hiddenScreenReaderText={hiddenScreenReaderText} size={size} className={withHighlightSol(cx("CircularIndeterminateLoadingIndicator", className))} isDeterminate={false}>
            <CircularLoadingIndicatorTrack />
            <CircularLoadingIndicatorSpinner className="CircularIndeterminateLoadingIndicator-spinner">
                <CircularLoadingIndicatorCircle className="CircularIndeterminateLoadingIndicator-spinnerCircle"/>
            </CircularLoadingIndicatorSpinner>
        </IndeterminateLoadingIndicatorBase>);
};
CircularIndeterminateLoadingIndicator.displayName = "CircularIndeterminateLoadingIndicator";
