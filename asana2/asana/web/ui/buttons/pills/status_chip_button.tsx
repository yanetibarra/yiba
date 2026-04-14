import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useButtonBase } from "asana/web/ui/buttons/base/button_base";
import { StatusChipPresentation, type StatusChipPresentationSentiment, type StatusChipPresentationProps, } from "asana/web/ui/chip/status_chip_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import React from "react";
export const supportedSentiments: readonly StatusChipButtonSentiment[] = [
    "default",
    "success",
    "warning",
    "danger",
    "selected",
    "success-strong",
] as const;
export type StatusChipButtonSentiment = Exclude<StatusChipPresentationSentiment, "beta-strong">;
interface StatusChipProps extends React.HTMLAttributes<HTMLDivElement> {
    sentiment: StatusChipPresentationProps["sentiment"];
    icon?: StatusChipPresentationProps["icon"];
    label: StatusChipPresentationProps["label"];
    services: UiServiceSet;
}
export const StatusChipButton: React.ForwardRefComponent<HTMLDivElement, StatusChipProps> = React.forwardRef<HTMLDivElement, StatusChipProps>(({ sentiment, icon, label, services, ...domProps }, ref) => {
    const buttonBase = useButtonBase({
        ...domProps,
        className: withHighlightSol(domProps.className ?? ""),
        services,
        ref,
    });
    return (<StatusChipPresentation {...buttonBase} isInteractive sentiment={sentiment} icon={icon} label={label} services={services}/>);
});
StatusChipButton.displayName = "StatusChipButton";
