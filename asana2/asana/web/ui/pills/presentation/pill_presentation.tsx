import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesProps } from "asana/web/ui/base/types";
import * as ColorHelpers from "asana/web/ui/colors/color_helpers";
import { type PillThemeablePresentationOptions, PillThemeablePresentation, type PillElementName, } from "asana/web/ui/pills/presentation/pill_themeable_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
export type PillPresentationSize = PillThemeablePresentationOptions["size"];
export interface PillPresentationOptions<T extends PillElementName = "div"> extends Omit<PillThemeablePresentationOptions<T>, "size"> {
    className?: string;
    color: ColorHelpers.CustomizationColor;
    isInteractive?: boolean;
    size?: PillPresentationSize;
    isDisabled?: boolean;
    services: UiServiceSet;
}
export type PillPresentationProps<T extends PillElementName = "div"> = TypesProps<PillPresentationOptions<T>>;
export const PillPresentation: Types<PillPresentationOptions<"div">> = createComponent<PillPresentationOptions>(({ className, color, isInteractive = false, isDisabled = false, size = "small", services, ...rest }) => {
    const colorStyle = ColorHelpers.styleNameForColor(color);
    const isGreyRampBackgroundEnabled = color === "none" && services.experiments.enabled("dsys_pill_grey_ramp_background");
    return (<PillThemeablePresentation className={withHighlightSol(cx({ "PillPresentation--isDisabled": isDisabled }, "PillPresentation", `PillPresentation--color${colorStyle}`, isInteractive && "PillPresentation--interactive", isGreyRampBackgroundEnabled && "PillPresentation--greyRampBackground", className), { type: "buildingBlock" })} size={size} services={services} {...rest}/>);
});
PillPresentation.displayName = "PillPresentation";
