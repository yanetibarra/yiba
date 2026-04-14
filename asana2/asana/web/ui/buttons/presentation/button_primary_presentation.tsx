import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesProps } from "asana/web/ui/base/types";
import { ButtonThemeablePresentation, type ButtonThemeablePresentationOptions, type ButtonThemeablePresentationElementName, } from "asana/web/ui/buttons/presentation/button_themeable_presentation";
import { classNameForSentiment, type Sentiment } from "asana/web/ui/colors/sentiment_helpers";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
export type ButtonPrimaryPresentationSize = "medium" | "large" | "xlarge";
export const supportedSentiments = [
    "success-strong",
    "warning-strong",
    "upsell-strong",
    "danger-strong",
    "beta-strong",
    "selected-strong",
] as const;
export type ButtonPrimaryPresentationSentiment = Extract<Sentiment, (typeof supportedSentiments)[number]>;
export type ButtonPrimaryPresentationOptions<T extends ButtonThemeablePresentationElementName = "div"> = Pick<ButtonThemeablePresentationOptions<T>, "as" | "icon" | "rightIcon" | "isDisabled" | "children" | "services"> & {
    className?: string;
    sentiment?: ButtonPrimaryPresentationSentiment;
    size?: ButtonPrimaryPresentationSize;
};
export type ButtonPrimaryPresentationProps<T extends ButtonThemeablePresentationElementName = "div"> = TypesProps<ButtonPrimaryPresentationOptions<T>>;
export const ButtonPrimaryPresentation: Types<ButtonPrimaryPresentationOptions<"div">> = createComponent<ButtonPrimaryPresentationOptions>(({ as = "div", sentiment = "selected-strong", size = "large", className, icon, rightIcon, isDisabled, children, services, ...domProps }) => {
    const sentimentStyle = classNameForSentiment(sentiment);
    return (<ButtonThemeablePresentation {...domProps} as={as} className={withHighlightSol(cx("ButtonPrimaryPresentation", `ButtonPrimaryPresentation--sentiment${sentimentStyle}`, isDisabled && "ButtonPrimaryPresentation--disabled", !isDisabled && "ButtonPrimaryPresentation--enabled", className), { type: "buildingBlock" })} size={size} isDisabled={isDisabled} icon={icon} rightIcon={rightIcon} services={services}>
                    {children}
                </ButtonThemeablePresentation>);
});
ButtonPrimaryPresentation.displayName = "ButtonPrimaryPresentation";
