import { IndeterminateLoadingIndicatorBase } from "asana/web/ui/loading_indicator/indeterminate_loading_indicator_base";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface LoadingIndicatorProps {
    className?: string;
    size?: "small" | "medium";
    isInverse?: boolean;
    hiddenScreenReaderText?: string;
}
export const LoadingIndicator: React.FC<LoadingIndicatorProps> = ({ className, size = "medium", isInverse, hiddenScreenReaderText, }: LoadingIndicatorProps) => {
    return (<IndeterminateLoadingIndicatorBase className={withHighlightSol(cx("LoadingIndicator", `LoadingIndicator--${size}`, className))} hiddenScreenReaderText={hiddenScreenReaderText}>
            <div className={cx({ "LoadingIndicator-circle--inverse": !!isInverse }, "LoadingIndicator-circle")}/>
        </IndeterminateLoadingIndicatorBase>);
};
LoadingIndicator.displayName = "LoadingIndicator";
