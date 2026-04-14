import React from "react";
type UseDeterminateLoadingProps = {
    percentage: number;
    transitionTiming?: number;
    onComplete?: () => void;
};
type UseDeterminateLoading = {
    hasStartedProgress: boolean;
    transitionStyles: {
        transitionDuration: string;
        transitionTimingFunction: string;
    };
    onTransitionEnd: () => void;
};
export const useDeterminateLoading = ({ percentage, transitionTiming = 400, onComplete, }: UseDeterminateLoadingProps): UseDeterminateLoading => {
    const [hasStartedProgress, setHasStartedProgress] = React.useState<boolean>(false);
    React.useEffect(() => {
        setHasStartedProgress(true);
    }, []);
    const transitionStyles = {
        transitionDuration: `${transitionTiming}ms`,
        transitionTimingFunction: percentage >= 100
            ? "cubic-bezier(0.5, 0.0, 0.9, 0.2)"
            : "ease-in-out",
    };
    const onTransitionEnd = (): void => {
        if (percentage >= 100) {
            onComplete?.();
        }
    };
    React.useEffect(() => {
        if (transitionTiming === 0 && percentage >= 100) {
            onComplete?.();
        }
    }, [onComplete, percentage, transitionTiming]);
    return { hasStartedProgress, transitionStyles, onTransitionEnd };
};
