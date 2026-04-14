import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export const LINEAR_LOADING_PROGRESS_TEST_ID = "LinearLoadingIndicatorPresentation-progress";
export interface LinearLoadingIndicatorPresentationProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
    isDeterminate?: boolean;
}
export const LinearLoadingIndicatorPresentation: React.FC<LinearLoadingIndicatorPresentationProps> = ({ className, isDeterminate = false, ...domProps }) => {
    return (<div className={withHighlightSol(cx("LinearLoadingIndicatorPresentation", className, {
            "LinearLoadingIndicatorPresentation--determinate": isDeterminate,
        }), {
            type: "buildingBlock",
        })} {...domProps}/>);
};
LinearLoadingIndicatorPresentation.displayName = "LinearLoadingIndicatorPresentation";
export interface LinearLoadingIndicatorProgressProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
}
export const LinearLoadingIndicatorProgress: React.FC<LinearLoadingIndicatorProgressProps> = ({ className, ...domProps }) => {
    return (<div className={cx("LinearLoadingIndicatorPresentation-progress", className)} data-testid={LINEAR_LOADING_PROGRESS_TEST_ID} {...domProps}/>);
};
LinearLoadingIndicatorProgress.displayName = "LinearLoadingIndicatorProgress";
