import { CircularLoadingIndicatorCircle, CircularLoadingIndicatorPresentation, type CircularLoadingIndicatorPresentationSize, CircularLoadingIndicatorSpinner, CircularLoadingIndicatorTrack, } from "asana/web/ui/loading_indicator/circular_loading_indicator_presentation";
import { DeterminateLoadingIndicatorBase } from "asana/web/ui/loading_indicator/determinate_loading_indicator_base";
import { useDeterminateLoading } from "asana/web/ui/loading_indicator/use_determinate_loading";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export type CircularDeterminateLoadingIndicatorSize = CircularLoadingIndicatorPresentationSize;
export interface CircularDeterminateLoadingIndicatorProps {
    className?: string;
    size?: CircularLoadingIndicatorPresentationSize;
    percentage: number;
    onComplete?: () => void;
    transitionTiming?: number;
}
export const CircularDeterminateLoadingIndicator: React.FC<CircularDeterminateLoadingIndicatorProps> = ({ className, size = "medium", percentage = 0, onComplete, transitionTiming, }: CircularDeterminateLoadingIndicatorProps) => {
    const { hasStartedProgress, transitionStyles, onTransitionEnd } = useDeterminateLoading({
        percentage,
        transitionTiming,
        onComplete,
    });
    return (<DeterminateLoadingIndicatorBase as={CircularLoadingIndicatorPresentation} percentage={percentage} className={withHighlightSol(cx("CircularDeterminateLoadingIndicator", className))} size={size} isDeterminate>
            <CircularLoadingIndicatorTrack />
            <CircularLoadingIndicatorSpinner className="CircularDeterminateLoadingIndicator-spinner">
                <CircularLoadingIndicatorCircle style={{
            strokeDasharray: !hasStartedProgress ? `0 1000` : `${percentage} 1000`,
            transitionProperty: "stroke-dasharray",
            ...transitionStyles,
        }} isRounded={hasStartedProgress && percentage > 0} onTransitionEnd={onTransitionEnd}/>
            </CircularLoadingIndicatorSpinner>
        </DeterminateLoadingIndicatorBase>);
};
CircularDeterminateLoadingIndicator.displayName = "CircularDeterminateLoadingIndicator";
