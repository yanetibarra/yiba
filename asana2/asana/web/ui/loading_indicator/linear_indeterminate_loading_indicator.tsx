import { IndeterminateLoadingIndicatorBase } from "asana/web/ui/loading_indicator/indeterminate_loading_indicator_base";
import { LinearLoadingIndicatorPresentation, type LinearLoadingIndicatorPresentationProps, LinearLoadingIndicatorProgress, } from "asana/web/ui/loading_indicator/linear_loading_indicator_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { cx } from "asana/web/ui/util/class_names";
import React from "react";
export interface LinearIndeterminateLoadingIndicatorProps extends LinearLoadingIndicatorPresentationProps {
    className?: string;
    hiddenScreenReaderText?: string;
}
export const LinearIndeterminateLoadingIndicator: React.FC<LinearIndeterminateLoadingIndicatorProps> = ({ className, hiddenScreenReaderText, onAnimationIteration }) => {
    return (<IndeterminateLoadingIndicatorBase as={LinearLoadingIndicatorPresentation} hiddenScreenReaderText={hiddenScreenReaderText} className={withHighlightSol(cx("LinearIndeterminateLoadingIndicator", className))} isDeterminate={false}>
            <LinearLoadingIndicatorProgress className="LinearIndeterminateLoadingIndicator-progress" onAnimationIteration={onAnimationIteration}/>
        </IndeterminateLoadingIndicatorBase>);
};
LinearIndeterminateLoadingIndicator.displayName = "LinearIndeterminateLoadingIndicator";
