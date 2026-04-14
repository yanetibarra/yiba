import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { Border, isPlaygroundAnimationEnabled, useSolPlaygroundTuningContext, } from "asana/web/sol_playground/context/sol_playground_tuning_context";
import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesProps } from "asana/web/ui/base/types";
import { HStack, type HStackProps } from "asana/web/ui/stack/h_stack";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export type IconButtonThemeablePresentationSize = "small" | "medium" | "large" | "xlarge";
export type IconButtonThemeablePresentationElementName = "div" | "a" | "button";
export type IconButtonThemeablePresentationOptions<T extends IconButtonThemeablePresentationElementName = "div"> = HStackProps<T> & {
    icon: React.ReactElement<{
        className?: string;
    }>;
    className?: string;
    isExpanded?: boolean;
    isDisabled?: boolean;
    size?: IconButtonThemeablePresentationSize;
    services: UiServiceSet;
};
export type IconButtonThemeablePresentationProps<T extends IconButtonThemeablePresentationElementName = "div"> = TypesProps<IconButtonThemeablePresentationOptions<T>>;
export const IconButtonThemeablePresentation: Types<IconButtonThemeablePresentationOptions<"div">> = createComponent<IconButtonThemeablePresentationOptions>(({ className, isExpanded, isDisabled, icon, size = "medium", services, ...rest }) => {
    const solPlaygroundTuningContext = useSolPlaygroundTuningContext();
    return (<HStack {...rest} display="inline" align="center" justify="center" className={withHighlightSol(cx({
            "IconButtonThemeablePresentation--isActive": !!isExpanded,
            "IconButtonThemeablePresentation--isEnabled": !isDisabled,
            "IconButtonThemeablePresentation--isDisabled": !!isDisabled,
            "IconButtonThemeablePresentation--playgroundBorderRadiusSoft": solPlaygroundTuningContext?.border === Border.Soft,
            "IconButtonThemeablePresentation--playgroundBorderRadiusSharp": solPlaygroundTuningContext?.border === Border.Sharp,
            "IconButtonThemeablePresentation--playgroundMoreAnimation": isPlaygroundAnimationEnabled(solPlaygroundTuningContext),
        }, "IconButtonThemeablePresentation", `IconButtonThemeablePresentation--${size}`, className), { type: "buildingBlock" })}>
                    {icon}
                </HStack>);
});
IconButtonThemeablePresentation.displayName = "IconButtonThemeablePresentation";
