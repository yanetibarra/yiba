import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { classNameForSentiment, type Sentiment } from "asana/web/ui/colors/sentiment_helpers";
import { PillThemeablePresentation } from "asana/web/ui/pills/presentation/pill_themeable_presentation";
import type { PillThemeablePresentationProps } from "asana/web/ui/pills/presentation/pill_themeable_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { InlineText } from "asana/web/ui/typography/inline_text";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export const supportedSentiments = [
    "default",
    "success",
    "success-strong",
    "warning",
    "warning-strong",
    "danger",
    "danger-strong",
    "upsell",
    "upsell-strong",
    "selected",
    "selected-strong",
    "beta",
    "beta-strong",
] as const;
export type StatusChipPresentationSentiment = Extract<Sentiment, (typeof supportedSentiments)[number]> | "disabled";
export interface StatusChipPresentationProps extends Omit<PillThemeablePresentationProps, "size"> {
    className?: string;
    isInteractive?: boolean;
    sentiment: StatusChipPresentationSentiment;
    icon?: React.ReactElement<{}>;
    label: React.ReactNode;
    services: UiServiceSet;
    size?: PillThemeablePresentationProps["size"];
}
export const StatusChipPresentation: React.ForwardRefComponent<HTMLDivElement, StatusChipPresentationProps> = React.forwardRef<HTMLDivElement, StatusChipPresentationProps>(({ className, isInteractive, label, sentiment, icon, services, ...domProps }, ref) => {
    const sentimentStyle = sentiment === "disabled" ? "Disabled" : classNameForSentiment(sentiment);
    return (<PillThemeablePresentation className={withHighlightSol(cx("StatusChipPresentation", `StatusChipPresentation--color${sentimentStyle}`, isInteractive && "StatusChipPresentation--interactive", className), { type: "buildingBlock" })} size="small" services={services} ref={ref} display="inline" {...domProps}>
                {icon}
                {typeof label === "string" ? (<InlineText overflow="truncate">{label}</InlineText>) : (label)}
            </PillThemeablePresentation>);
});
StatusChipPresentation.displayName = "StatusChipPresentation";
