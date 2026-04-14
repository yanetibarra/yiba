import * as DurationTokens from "asana/web/ui/animation/duration_tokens";
import { useCssTransition, type UseCssTransitionProps, type CssTransitionState, } from "asana/web/ui/animation/use_css_transition";
import cx from "asana/web/ui/util/class_names";
export interface UseOpacityTransitionProps extends UseCssTransitionProps {
    isDisabled?: boolean;
}
const getOpacity = (currentState: CssTransitionState) => {
    switch (currentState) {
        case "invisible":
            return 0;
        case "appearing-start":
            return 0;
        case "appearing-end":
            return 1;
        case "visible":
            return 1;
        case "disappearing-start":
            return 1;
        case "disappearing-end":
            return 0;
    }
};
export const useOpacityTransition = ({ isDisabled, ...props }: UseOpacityTransitionProps): {
    className: string;
    isOpen: boolean;
} => {
    const { currentState } = useCssTransition({
        ...props,
        enterAnimationDurationMs: DurationTokens.enterOpacitySmall,
        exitAnimationDurationMs: DurationTokens.exitOpacitySmall,
        isDisabled,
    });
    const opacity = getOpacity(currentState);
    const direction = currentState === "appearing-start" || currentState === "appearing-end" ? "enter" : "exit";
    if (isDisabled) {
        return {
            className: cx(null),
            isOpen: props.isOpen,
        };
    }
    return {
        className: cx("UseOpacityTransition", `UseOpacityTransition-opacity${opacity}`, `UseOpacityTransition-direction--${direction}`),
        isOpen: currentState !== "invisible",
    };
};
