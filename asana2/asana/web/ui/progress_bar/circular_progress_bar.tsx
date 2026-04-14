import { CircularLoadingIndicatorCircle, CircularLoadingIndicatorPresentation, type CircularLoadingIndicatorPresentationSize, CircularLoadingIndicatorSpinner, CircularLoadingIndicatorTrack, } from "asana/web/ui/loading_indicator/circular_loading_indicator_presentation";
import { useDeterminateLoading } from "asana/web/ui/loading_indicator/use_determinate_loading";
import { MeterBase } from "asana/web/ui/progress_bar/meter_base";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export type CircularProgressBarSize = CircularLoadingIndicatorPresentationSize;
export interface CircularProgressBarProps {
    className?: string;
    size?: CircularLoadingIndicatorPresentationSize;
    percentage: number;
    onComplete?: () => void;
    transitionTiming?: number;
}
export const CircularProgressBar: React.FC<CircularProgressBarProps> = ({ className, size = "medium", percentage = 0, onComplete, transitionTiming, }: CircularProgressBarProps) => {
    const { hasStartedProgress, transitionStyles, onTransitionEnd } = useDeterminateLoading({
        percentage,
        transitionTiming,
        onComplete,
    });
    return (<MeterBase as={CircularLoadingIndicatorPresentation} percentage={percentage} className={withHighlightSol(cx("CircularProgressBar", className))} size={size} isDeterminate>
            <CircularLoadingIndicatorTrack />
            <CircularLoadingIndicatorSpinner className="CircularProgressBar-spinner">
                <CircularLoadingIndicatorCircle style={{
            strokeDasharray: !hasStartedProgress ? `0 1000` : `${percentage} 1000`,
            transitionProperty: "stroke-dasharray",
            ...transitionStyles,
        }} isRounded={hasStartedProgress && percentage > 0} onTransitionEnd={onTransitionEnd}/>
            </CircularLoadingIndicatorSpinner>
        </MeterBase>);
};
CircularProgressBar.displayName = "CircularProgressBar";
