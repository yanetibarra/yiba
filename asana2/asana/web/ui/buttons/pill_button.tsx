import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useButtonBase } from "asana/web/ui/buttons/base/button_base";
import { PillPresentation, type PillPresentationProps, } from "asana/web/ui/pills/presentation/pill_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import React from "react";
interface PillButton extends React.HTMLAttributes<HTMLDivElement> {
    color: PillPresentationProps["color"];
    size?: PillPresentationProps["size"];
    display?: PillPresentationProps["display"];
    children: React.ReactNode;
    services: UiServiceSet;
}
export const PillButton: React.ForwardRefComponent<HTMLDivElement, PillButton> = React.forwardRef<HTMLDivElement, PillButton>(({ color, children, display, services, ...domProps }, ref) => {
    const buttonBase = useButtonBase({
        ...domProps,
        className: withHighlightSol(domProps.className ?? ""),
        services,
        ref,
    });
    return (<PillPresentation {...buttonBase} color={color} isInteractive display={display} services={services}>
            {children}
        </PillPresentation>);
});
PillButton.displayName = "PillButton";
