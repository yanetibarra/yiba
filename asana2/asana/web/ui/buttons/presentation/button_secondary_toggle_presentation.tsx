import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesProps } from "asana/web/ui/base/types";
import { ButtonThemeablePresentation, type ButtonThemeablePresentationElementName, type ButtonThemeablePresentationOptions, } from "asana/web/ui/buttons/presentation/button_themeable_presentation";
import type { ButtonThemeablePresentationSize } from "asana/web/ui/buttons/presentation/button_themeable_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
export type ButtonSecondaryTogglePresentationSize = ButtonThemeablePresentationSize;
export type ButtonSecondaryTogglePresentationOptions<T extends ButtonThemeablePresentationElementName = "div"> = Pick<ButtonThemeablePresentationOptions<T>, "as" | "icon" | "isDisabled" | "isExpanded" | "children" | "services"> & {
    className?: string;
    isPressed?: boolean;
    size?: ButtonSecondaryTogglePresentationSize;
};
export type ButtonSecondaryTogglePresentationProps<T extends ButtonThemeablePresentationElementName = "div"> = TypesProps<ButtonSecondaryTogglePresentationOptions<T>>;
export const ButtonSecondaryTogglePresentation: Types<ButtonSecondaryTogglePresentationOptions<"div">> = createComponent<ButtonSecondaryTogglePresentationOptions>(({ as = "div", className, icon, isDisabled, isExpanded, children, services, isPressed, size, ...domProps }) => {
    return (<ButtonThemeablePresentation {...domProps} as={as} className={withHighlightSol(cx({
            "ButtonSecondaryTogglePresentation--isNotPressed": !isPressed,
            "ButtonSecondaryTogglePresentation--isPressed": isPressed,
        }, "ButtonSecondaryTogglePresentation", className), { type: "buildingBlock" })} isDisabled={isDisabled} isExpanded={isExpanded} icon={icon} size={size} services={services}>
                {children}
            </ButtonThemeablePresentation>);
});
ButtonSecondaryTogglePresentation.displayName = "ButtonSecondaryTogglePresentation";
