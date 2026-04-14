import { DeterminateLoadingIndicatorBase } from "asana/web/ui/loading_indicator/determinate_loading_indicator_base";
import { LinearLoadingIndicatorPresentation, LinearLoadingIndicatorProgress, } from "asana/web/ui/loading_indicator/linear_loading_indicator_presentation";
import { useDeterminateLoading } from "asana/web/ui/loading_indicator/use_determinate_loading";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { cx } from "asana/web/ui/util/class_names";
import React from "react";
export interface LinearDeterminateLoadingIndicatorProps {
    className?: string;
    percentage: number;
    onComplete?: () => void;
    transitionTiming?: number;
}
export const LinearDeterminateLoadingIndicator: React.FC<LinearDeterminateLoadingIndicatorProps> = ({ className, percentage = 0, onComplete, transitionTiming }) => {
    const { hasStartedProgress, transitionStyles, onTransitionEnd } = useDeterminateLoading({
        percentage,
        transitionTiming,
        onComplete,
    });
    return (<DeterminateLoadingIndicatorBase as={LinearLoadingIndicatorPresentation} percentage={percentage} className={withHighlightSol(cx("LinearDeterminateLoadingIndicator", className))} isDeterminate>
            <LinearLoadingIndicatorProgress style={{
            right: `${100 - (!hasStartedProgress ? 0 : percentage)}%`,
            transitionProperty: "right",
            ...transitionStyles,
        }} onTransitionEnd={onTransitionEnd}/>
        </DeterminateLoadingIndicatorBase>);
};
LinearDeterminateLoadingIndicator.displayName = "LinearDeterminateLoadingIndicator";
