import * as EasingFunctions from "asana/web/ui/animation/easing_functions";
import { useMeterBase } from "asana/web/ui/progress_bar/meter_base";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface ProgressBarProps {
    className?: string;
    percentage: number;
    transition?: number;
}
export const ProgressBar: React.FC<ProgressBarProps> = ({ className, percentage, transition }) => {
    const otherProps = useMeterBase({ percentage: percentage * 100 });
    const clamp = (min: number, max: number) => (x: number) => Math.max(min, Math.min(max, x));
    const transitionDuration = transition ?? 400;
    return (<div {...otherProps} className={withHighlightSol(cx("ProgressBar", className))}>
            <div className="ProgressBar-indicator" style={{
            width: Math.floor(clamp(0, 1)(percentage) * 100) + "%",
            ...(transitionDuration > 0
                ? {
                    transition: `width ${transitionDuration}ms ${EasingFunctions.START_AND_END_ON_SCREEN}`,
                }
                : {}),
        }}/>
        </div>);
};
ProgressBar.displayName = "ProgressBar";
