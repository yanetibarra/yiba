import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesProps } from "asana/web/ui/base/types";
import { ButtonThemeablePresentation, type ButtonThemeablePresentationOptions, type ButtonThemeablePresentationElementName, } from "asana/web/ui/buttons/presentation/button_themeable_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
export type ButtonSegmentPresentationSize = "small" | "medium" | "large" | "xlarge";
export type ButtonSegmentPresentationOptions<T extends ButtonThemeablePresentationElementName = "div"> = Pick<ButtonThemeablePresentationOptions<T>, "as" | "icon" | "isDisabled" | "children" | "services"> & {
    className?: string;
    isSelected?: boolean;
    size?: ButtonSegmentPresentationSize;
};
export type ButtonSegmentPresentationProps<T extends ButtonThemeablePresentationElementName = "div"> = TypesProps<ButtonSegmentPresentationOptions<T>>;
export const ButtonSegmentPresentation: Types<ButtonSegmentPresentationOptions<"div">> = createComponent<ButtonSegmentPresentationOptions>(({ as = "div", className, isSelected, size = "medium", services, ...rest }) => {
    return (<ButtonThemeablePresentation {...rest} as={as} services={services} size={size} className={withHighlightSol(cx("ButtonSegmentPresentation", className, {
            "ButtonSegmentPresentation--selected": isSelected,
        }), { type: "buildingBlock" })}/>);
});
ButtonSegmentPresentation.displayName = "ButtonSegmentPresentation";
