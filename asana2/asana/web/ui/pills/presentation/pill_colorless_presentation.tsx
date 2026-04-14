import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesProps } from "asana/web/ui/base/types";
import { PillThemeablePresentation, type PillElementName, type PillThemeablePresentationOptions, } from "asana/web/ui/pills/presentation/pill_themeable_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
export type PillColorlessPresentationSize = PillThemeablePresentationOptions["size"];
export interface PillColorlessPresentationOptions<T extends PillElementName = "div"> extends Omit<PillThemeablePresentationOptions<T>, "size"> {
    className?: string;
    isInteractive?: boolean;
    size?: PillColorlessPresentationSize;
    services: UiServiceSet;
}
export type PillColorlessPresentationProps<T extends PillElementName = "div"> = TypesProps<PillColorlessPresentationOptions<T>>;
export const PillColorlessPresentation: Types<PillColorlessPresentationOptions<"div">> = createComponent<PillColorlessPresentationOptions>(({ className, isInteractive = false, size = "small", services, ...rest }) => {
    return (<PillThemeablePresentation className={withHighlightSol(cx("PillColorlessPresentation", isInteractive && "PillColorlessPresentation--interactive", className), { type: "buildingBlock" })} size={size} services={services} {...rest}/>);
});
PillColorlessPresentation.displayName = "PillColorlessPresentation";
