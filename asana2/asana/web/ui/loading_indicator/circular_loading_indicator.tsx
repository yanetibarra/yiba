import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { CircularDeterminateLoadingIndicator } from "asana/web/ui/loading_indicator/circular_determinate_loading_indicator";
import { CircularIndeterminateLoadingIndicator, type CircularIndeterminateLoadingIndicatorSize, } from "asana/web/ui/loading_indicator/circular_indeterminate_loading_indicator";
import React from "react";
export interface CircularLoadingIndicatorProps {
    services: UiServiceSet;
    className?: string;
    size?: CircularIndeterminateLoadingIndicatorSize;
    hiddenScreenReaderText?: string;
    percentage?: number | null;
    onComplete?: () => void;
    transitionTiming?: number;
}
export const CircularLoadingIndicator: React.FC<CircularLoadingIndicatorProps> = ({ className, services, size, hiddenScreenReaderText, transitionTiming, percentage, onComplete, }) => {
    const hasProgress = percentage !== null && percentage !== undefined;
    return hasProgress ? (<CircularDeterminateLoadingIndicator className={className} size={size} transitionTiming={transitionTiming} percentage={percentage} onComplete={onComplete}/>) : (<CircularIndeterminateLoadingIndicator className={className} services={services} hiddenScreenReaderText={hiddenScreenReaderText} size={size}/>);
};
CircularLoadingIndicator.displayName = "CircularLoadingIndicator";
