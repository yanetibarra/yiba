import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesProps } from "asana/web/ui/base/types";
import { type IconButtonThemeablePresentationElementName, type IconButtonThemeablePresentationSize, type IconButtonThemeablePresentationOptions, IconButtonThemeablePresentation, } from "asana/web/ui/buttons/presentation/icon_button_themeable_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
export type SubtleIconButtonSize = Extract<IconButtonThemeablePresentationSize, "small" | "medium" | "large">;
export type ButtonSubtleIconPresentationOptions<T extends IconButtonThemeablePresentationElementName = "div"> = Omit<IconButtonThemeablePresentationOptions<T>, "size"> & {
    isInverse?: boolean;
    size?: SubtleIconButtonSize;
};
export type ButtonSubtleIconPresentationProps<T extends IconButtonThemeablePresentationElementName = "div"> = TypesProps<ButtonSubtleIconPresentationOptions<T>>;
export const ButtonSubtleIconPresentation: Types<ButtonSubtleIconPresentationOptions<"div">> = createComponent<ButtonSubtleIconPresentationOptions>(({ className, isInverse, services, ...rest }) => {
    return (<IconButtonThemeablePresentation {...rest} className={withHighlightSol(cx({
            "ButtonSubtleIconPresentation--standardTheme": !isInverse,
            "ButtonSubtleIconPresentation--inverseTheme": !!isInverse,
        }, "ButtonSubtleIconPresentation", className), { type: "buildingBlock" })} services={services}/>);
});
ButtonSubtleIconPresentation.displayName = "ButtonSubtleIconPresentation";
