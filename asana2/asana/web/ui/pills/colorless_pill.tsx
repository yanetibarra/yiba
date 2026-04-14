import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { PillColorlessPresentation, type PillColorlessPresentationProps, } from "asana/web/ui/pills/presentation/pill_colorless_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import React from "react";
export interface ColorlessPillProps extends Omit<PillColorlessPresentationProps, "isInteractive"> {
    services: UiServiceSet;
}
export const ColorlessPill: React.ForwardRefComponent<HTMLDivElement, ColorlessPillProps> = React.forwardRef<HTMLDivElement, ColorlessPillProps>(({ services, ...presentationProps }, ref) => {
    return (<PillColorlessPresentation {...presentationProps} ref={ref} services={services} className={withHighlightSol(presentationProps.className ?? "")}/>);
});
ColorlessPill.displayName = "ColorlessPill";
