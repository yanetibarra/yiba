import { Spacing, useSolPlaygroundTuningContext, } from "asana/web/sol_playground/context/sol_playground_tuning_context";
import { Base } from "asana/web/ui/base/base";
import { createComponent, createHook } from "asana/web/ui/base/system";
import type { Types, TypesAs, TypesHook, TypesOptions } from "asana/web/ui/base/types";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { cx } from "asana/web/ui/util/class_names";
export const makeSpacer = (customClassName?: string): string => cx(customClassName, "Stack--spacer");
export const makeInflexible = (customClassName?: string): string => cx(customClassName, "Stack--inflexible");
export const AlignOptions = ["start", "center", "end", "stretch", "baseline"] as const;
export const DirectionOptions = ["row", "column"] as const;
export const DisplayOptions = ["block", "inline"] as const;
export const GapOptions = [
    "spacing-0",
    "spacing-4",
    "spacing-8",
    "spacing-12",
    "spacing-16",
    "spacing-24",
    "spacing-32",
    "spacing-48",
    "spacing-64",
    "spacing-80",
] as const;
export const JustifyOptions = ["start", "center", "end", "space-between", "space-around"] as const;
export type StackAlign = (typeof AlignOptions)[number];
export type StackDirection = (typeof DirectionOptions)[number];
export type StackDisplay = (typeof DisplayOptions)[number];
export type StackGap = (typeof GapOptions)[number];
export type StackJustify = (typeof JustifyOptions)[number];
export interface StackOptions<T extends TypesAs = "div"> extends TypesOptions<T> {
    direction: StackDirection;
    align?: StackAlign;
    display?: StackDisplay;
    gap?: StackGap;
    justify?: StackJustify;
    wrap?: boolean;
}
export const useStack: TypesHook<StackOptions<"div">> = createHook<StackOptions>(({ align, direction, display = "block", gap, justify, className, wrap, ...props }) => {
    const solPlaygroundTuningContext = useSolPlaygroundTuningContext();
    const computedGap = (() => {
        if (!gap || !solPlaygroundTuningContext?.text) {
            return gap;
        }
        switch (gap) {
            case "spacing-0":
                return "spacing-0";
            case "spacing-4":
                return "spacing-8";
            case "spacing-8":
                return "spacing-12";
            case "spacing-12":
                return "spacing-16";
            case "spacing-16":
                return "spacing-24";
            case "spacing-24":
                return "spacing-32";
            case "spacing-32":
                return "spacing-48";
            case "spacing-48":
                return "spacing-64";
            case "spacing-64":
                return "spacing-80";
            case "spacing-80":
            default:
                return gap;
        }
    })();
    return {
        ...props,
        className: withHighlightSol(cx(className, "Stack", !!align && `Stack--align-${align}`, `Stack--direction-${direction}`, `Stack--display-${display}`, !!computedGap && `Stack--spacing-${computedGap}`, !!justify && `Stack--justify-${justify}`, !!wrap && `Stack--wrap`, {
            "Stack--spacingSmall": solPlaygroundTuningContext?.spacing === Spacing.Small,
            "Stack--spacingLarge": solPlaygroundTuningContext?.spacing === Spacing.Large,
        }), {
            type: "buildingBlock",
        }),
    };
});
export const Stack: Types<StackOptions<"div">> = createComponent<StackOptions>(props => (<Base {...useStack(props)}/>));
Stack.displayName = "Stack";
