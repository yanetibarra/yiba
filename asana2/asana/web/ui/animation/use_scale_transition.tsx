import * as DurationTokens from "asana/web/ui/animation/duration_tokens";
import { useCssTransition, type CssTransitionState, type UseCssTransitionProps, } from "asana/web/ui/animation/use_css_transition";
import { cx } from "asana/web/ui/util/class_names";
export type UseScaleTransformTransformOrigins = "center" | "topLeft" | "topRight" | "topCenter" | "bottomLeft" | "bottomRight" | "bottomCenter" | "centerLeft" | "centerRight";
export interface UseScaleTransitionProps extends UseCssTransitionProps {
    isDisabled?: boolean;
    transformOrigin: UseScaleTransformTransformOrigins;
}
const getScale = (currentState: CssTransitionState) => {
    switch (currentState) {
        case "invisible":
            return "None";
        case "appearing-start":
            return "Half";
        case "appearing-end":
            return "Full";
        case "visible":
            return "Full";
        case "disappearing-start":
            return "Full";
        case "disappearing-end":
            return "Half";
    }
};
export const useScaleTransition = ({ isDisabled, transformOrigin, ...props }: UseScaleTransitionProps): {
    className: string;
    isOpen: boolean;
} => {
    const { currentState } = useCssTransition({
        ...props,
        enterAnimationDurationMs: DurationTokens.enterSmall,
        exitAnimationDurationMs: DurationTokens.exitSmall,
        isDisabled,
    });
    const scale = getScale(currentState);
    const direction = currentState === "appearing-start" || currentState === "appearing-end" ? "enter" : "exit";
    if (isDisabled) {
        return {
            className: cx(null),
            isOpen: props.isOpen,
        };
    }
    return {
        className: cx("UseScaleTransition", `UseScaleTransition-scale--scale${scale}`, `UseScaleTransition-direction--${direction}`, `UseScaleTransition-transformOrigin--${transformOrigin}`),
        isOpen: currentState !== "invisible",
    };
};
