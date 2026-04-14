import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
const viewBoxSize = 48;
const strokeWidth = viewBoxSize / 12;
const commonCircleProperties = {
    cx: "50%",
    cy: "50%",
    strokeWidth,
    r: viewBoxSize / 2 - strokeWidth / 2,
    pathLength: "100",
};
export type CircularLoadingIndicatorPresentationSize = "small" | "medium";
export const CIRCULAR_LOADING_SPINNER_CIRCLE_TEST_ID = "CircularLoadingIndicatorPresentation-spinnerCircle";
export interface CircularLoadingIndicatorPresentationProps {
    size?: CircularLoadingIndicatorPresentationSize;
    className: string;
    isDeterminate?: boolean;
    children?: React.ReactNode;
}
export const CircularLoadingIndicatorPresentation: React.FC<CircularLoadingIndicatorPresentationProps> = ({ size = "medium", children, className, isDeterminate = false, ...domProps }) => {
    return (<div className={withHighlightSol(cx(className, "CircularLoadingIndicatorPresentation", `CircularLoadingIndicatorPresentation--${size}`, `CircularLoadingIndicatorPresentation--${isDeterminate ? "determinate" : "indeterminate"}`), { type: "buildingBlock" })} {...domProps}>
            {children}
        </div>);
};
CircularLoadingIndicatorPresentation.displayName = "CircularLoadingIndicatorPresentation";
export const CircularLoadingIndicatorTrack: React.FC<{
    className?: string;
}> = ({ className }) => {
    return (<svg className={cx("CircularLoadingIndicatorPresentation-track", className)} viewBox={`0 0 ${viewBoxSize} ${viewBoxSize}`}>
            <circle {...commonCircleProperties}/>
        </svg>);
};
CircularLoadingIndicatorTrack.displayName = "CircularLoadingIndicatorPresentationTrack";
interface CircularLoadingIndicatorSpinnerProps extends React.SVGProps<SVGSVGElement> {
    className?: string;
    children?: React.ReactNode;
}
export const CircularLoadingIndicatorSpinner: React.FC<CircularLoadingIndicatorSpinnerProps> = ({ className, children, ...domProps }) => {
    return (<svg className={cx("CircularLoadingIndicatorPresentation-spinner", className)} viewBox={`0 0 ${viewBoxSize} ${viewBoxSize}`} {...domProps}>
            {children}
        </svg>);
};
CircularLoadingIndicatorSpinner.displayName = "CircularLoadingIndicatorPresentationSpinner";
interface CircularLoadingIndicatorCircleProps extends React.SVGProps<SVGCircleElement> {
    className?: string;
    isRounded?: boolean;
}
export const CircularLoadingIndicatorCircle: React.FC<CircularLoadingIndicatorCircleProps> = ({ className, isRounded = true, ...domProps }) => {
    return (<circle className={cx({ "CircularLoadingIndicatorPresentation-spinnerCircle--rounded": isRounded }, "CircularLoadingIndicatorPresentation-spinnerCircle", className)} data-testid={CIRCULAR_LOADING_SPINNER_CIRCLE_TEST_ID} {...domProps} {...commonCircleProperties}/>);
};
CircularLoadingIndicatorCircle.displayName = "CircularLoadingIndicatorPresentationCircle";
