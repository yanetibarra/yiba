import * as ColorHelpers from "asana/web/ui/colors/color_helpers";
import { PillPresentation, type PillPresentationProps, } from "asana/web/ui/pills/presentation/pill_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export type PillSize = PillPresentationProps["size"];
export type PillColor = PillPresentationProps["color"];
export interface PillProps extends Omit<PillPresentationProps, "isInteractive"> {
    color: PillPresentationProps["color"];
    size?: PillSize;
}
export const Pill: React.FC<React.PropsWithChildren<PillProps>> = pureComponent(({ color = ColorHelpers.colorStyles.None, className, children, size = "small", services, ...otherProps }) => {
    return (<PillPresentation className={withHighlightSol(className)} size={size} color={color} services={services} {...otherProps}>
                {children}
            </PillPresentation>);
});
Pill.displayName = "Pill";
