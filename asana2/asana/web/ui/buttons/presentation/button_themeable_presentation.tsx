import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { Border, isPlaygroundAnimationEnabled, useSolPlaygroundTuningContext, } from "asana/web/sol_playground/context/sol_playground_tuning_context";
import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesProps } from "asana/web/ui/base/types";
import { HStack, type HStackProps } from "asana/web/ui/stack/h_stack";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export type ButtonThemeablePresentationSize = "small" | "medium" | "large" | "xlarge";
export type ButtonThemeablePresentationElementName = "div" | "a" | "button";
export type ButtonThemeablePresentationOptions<T extends ButtonThemeablePresentationElementName = "div"> = HStackProps<T> & {
    className?: string;
    icon?: React.ReactElement<{
        className?: string;
    }>;
    isExpanded?: boolean;
    isDisabled?: boolean;
    children?: React.ReactNode;
    rightIcon?: React.ReactElement<{
        className?: string;
    }>;
    size?: ButtonThemeablePresentationSize;
    services: UiServiceSet;
};
export type ButtonThemeablePresentationProps<T extends ButtonThemeablePresentationElementName = "div"> = TypesProps<ButtonThemeablePresentationOptions<T>>;
export const ButtonThemeablePresentation: Types<ButtonThemeablePresentationOptions<"div">> = createComponent<ButtonThemeablePresentationOptions>(({ isExpanded, isDisabled, icon, size = "large", rightIcon, children, services, className, ...rest }) => {
    const solPlaygroundTuningContext = useSolPlaygroundTuningContext();
    return (<HStack {...rest} display="inline" align="center" justify="center" className={withHighlightSol(cx({
            "ButtonThemeablePresentation--isActive": !!isExpanded,
            "ButtonThemeablePresentation--isEnabled": !isDisabled,
            "ButtonThemeablePresentation--isDisabled": !!isDisabled,
            "ButtonThemeablePresentation--withNoLabel": !children,
            "ButtonThemeablePresentation--playgroundBorderRadiusSoft": solPlaygroundTuningContext?.border === Border.Soft,
            "ButtonThemeablePresentation--playgroundBorderRadiusSharp": solPlaygroundTuningContext?.border === Border.Sharp,
            "ButtonThemeablePresentation--playgroundTextBigger": !!solPlaygroundTuningContext?.text,
            "ButtonThemeablePresentation--playgroundMoreAnimation": isPlaygroundAnimationEnabled(solPlaygroundTuningContext),
        }, "ButtonThemeablePresentation", `ButtonThemeablePresentation--${size}`, className), { type: "buildingBlock" })}>
                    {icon &&
            !solPlaygroundTuningContext?.declutterIcons &&
            React.cloneElement(icon, {
                className: cx("ButtonThemeablePresentation-leftIcon", icon.props.className),
            })}
                    {children}
                    {rightIcon &&
            React.cloneElement(rightIcon, {
                className: cx("ButtonThemeablePresentation-rightIcon", rightIcon.props.className),
            })}
                </HStack>);
});
ButtonThemeablePresentation.displayName = "ButtonThemeablePresentation";
