import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { Border, useSolPlaygroundTuningContext, } from "asana/web/sol_playground/context/sol_playground_tuning_context";
import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesProps } from "asana/web/ui/base/types";
import { HStack, type HStackProps } from "asana/web/ui/stack/h_stack";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { InlineText } from "asana/web/ui/typography/inline_text";
import cx from "asana/web/ui/util/class_names";
export type PillThemeablePresentationSize = "small" | "medium";
export type PillElementName = "div" | "a";
export type PillThemeablePresentationOptions<T extends PillElementName = "div"> = HStackProps<T> & {
    className?: string;
    isSelected?: boolean;
    align?: HStackProps<T>["align"];
    gap?: HStackProps<T>["gap"];
    size: PillThemeablePresentationSize;
    services: UiServiceSet;
};
export type PillThemeablePresentationProps<T extends PillElementName = "div"> = TypesProps<PillThemeablePresentationOptions<T>>;
export const PillThemeablePresentation: Types<PillThemeablePresentationOptions<"div">> = createComponent<PillThemeablePresentationOptions>(({ className, size, children, isSelected = false, align = "center", gap = "spacing-4", services, ...rest }) => {
    const solPlaygroundTuningContext = useSolPlaygroundTuningContext();
    return (<HStack className={withHighlightSol(cx({
            "PillThemeablePresentation--selected": isSelected,
            "PillThemeablePresentation--playgroundBorderRadiusSharp": solPlaygroundTuningContext?.border === Border.Sharp,
            "PillThemeablePresentation--playgroundBorderRadiusSoft": solPlaygroundTuningContext?.border === Border.Soft,
        }, "PillThemeablePresentation", `PillThemeablePresentation--${size}`, className), { type: "buildingBlock" })} align={align} gap={gap} {...rest}>
                    {typeof children === "string" ? (<InlineText overflow="truncate">{children}</InlineText>) : (children)}
                </HStack>);
});
PillThemeablePresentation.displayName = "PillThemeablePresentation";
