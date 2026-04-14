import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { LinearDeterminateLoadingIndicator } from "asana/web/ui/loading_indicator/linear_determinate_loading_indicator";
import { LinearIndeterminateLoadingIndicator } from "asana/web/ui/loading_indicator/linear_indeterminate_loading_indicator";
import React from "react";
export interface LinearLoadingIndicatorProps {
    services: UiServiceSet;
    className?: string;
    hiddenScreenReaderText?: string;
    percentage?: number | null;
    onComplete?: () => void;
    transitionTiming?: number;
}
type UseMorphingLinearLoadingIndicator = {
    onAnimationIteration: () => void;
    hasFinishedAnimation: boolean;
};
export const useMorphingLinearLoadingIndicator = ({ hasProgress, }: {
    hasProgress: boolean;
}): UseMorphingLinearLoadingIndicator => {
    const [hasFinishedAnimation, setHasFinishedAnimation] = React.useState<boolean>(hasProgress);
    React.useEffect(() => {
        if (!hasProgress) {
            setHasFinishedAnimation(false);
        }
    }, [hasProgress]);
    return {
        onAnimationIteration: (): void => {
            if (hasProgress) {
                setHasFinishedAnimation(true);
            }
        },
        hasFinishedAnimation,
    };
};
export const LinearLoadingIndicator: React.FC<LinearLoadingIndicatorProps> = ({ className, hiddenScreenReaderText, percentage, onComplete, transitionTiming, }: LinearLoadingIndicatorProps) => {
    const hasProgress = percentage !== null && percentage !== undefined;
    const { hasFinishedAnimation, onAnimationIteration } = useMorphingLinearLoadingIndicator({
        hasProgress,
    });
    return hasFinishedAnimation && hasProgress ? (<LinearDeterminateLoadingIndicator className={className} percentage={percentage} onComplete={onComplete} transitionTiming={transitionTiming}/>) : (<LinearIndeterminateLoadingIndicator className={className} onAnimationIteration={onAnimationIteration} hiddenScreenReaderText={hiddenScreenReaderText}/>);
};
LinearLoadingIndicator.displayName = "LinearLoadingIndicator";
