import * as TypeGuards from "luna/web/tsutil/type_guards";
export type Sentiment = "default" | "success" | "warning" | "upsell" | "danger" | "beta" | "selected" | "success-strong" | "warning-strong" | "upsell-strong" | "danger-strong" | "beta-strong" | "selected-strong";
export const sentimentStyles: {
    readonly Default: "default";
    readonly Success: "success";
    readonly Warning: "warning";
    readonly Upsell: "upsell";
    readonly Danger: "danger";
    readonly Beta: "beta";
    readonly Selected: "selected";
    readonly SuccessStrong: "success-strong";
    readonly WarningStrong: "warning-strong";
    readonly UpsellStrong: "upsell-strong";
    readonly DangerStrong: "danger-strong";
    readonly BetaStrong: "beta-strong";
    readonly SelectedStrong: "selected-strong";
} = {
    Default: "default",
    Success: "success",
    Warning: "warning",
    Upsell: "upsell",
    Danger: "danger",
    Beta: "beta",
    Selected: "selected",
    SuccessStrong: "success-strong",
    WarningStrong: "warning-strong",
    UpsellStrong: "upsell-strong",
    DangerStrong: "danger-strong",
    BetaStrong: "beta-strong",
    SelectedStrong: "selected-strong",
} as const satisfies Record<string, Sentiment>;
const sentimentStylesList = Object.values(sentimentStyles);
export const isSentiment: TypeGuards.TypeGuard<string, Sentiment> = TypeGuards.isElementOf(sentimentStylesList);
export function classNameForSentiment(sentiment: Sentiment): string {
    switch (sentiment) {
        case "default":
            return "Default";
        case "success":
            return "Success";
        case "warning":
            return "Warning";
        case "upsell":
            return "Upsell";
        case "danger":
            return "Danger";
        case "beta":
            return "Beta";
        case "selected":
            return "Selected";
        case "success-strong":
            return "SuccessStrong";
        case "warning-strong":
            return "WarningStrong";
        case "upsell-strong":
            return "UpsellStrong";
        case "danger-strong":
            return "DangerStrong";
        case "beta-strong":
            return "BetaStrong";
        case "selected-strong":
            return "SelectedStrong";
    }
}
