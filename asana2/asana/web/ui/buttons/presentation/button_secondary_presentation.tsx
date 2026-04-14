import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesProps } from "asana/web/ui/base/types";
import { ButtonThemeablePresentation, type ButtonThemeablePresentationOptions, type ButtonThemeablePresentationElementName, } from "asana/web/ui/buttons/presentation/button_themeable_presentation";
import { classNameForSentiment, type Sentiment } from "asana/web/ui/colors/sentiment_helpers";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
export type ButtonSecondaryPresentationSize = "small" | "medium" | "large" | "xlarge";
export const supportedSentiments = [
    "default",
    "success",
    "warning",
    "upsell",
    "danger",
    "beta",
    "selected",
] as const;
export type ButtonSecondaryPresentationSentiment = Extract<Sentiment, (typeof supportedSentiments)[number]>;
export type ButtonSecondaryPresentationOptions<T extends ButtonThemeablePresentationElementName = "div"> = Pick<ButtonThemeablePresentationOptions<T>, "as" | "icon" | "rightIcon" | "isDisabled" | "children" | "services"> & {
    className?: string;
    sentiment?: ButtonSecondaryPresentationSentiment;
    size?: ButtonSecondaryPresentationSize;
};
export type ButtonSecondaryPresentationProps<T extends ButtonThemeablePresentationElementName = "div"> = TypesProps<ButtonSecondaryPresentationOptions<T>>;
export const ButtonSecondaryPresentation: Types<ButtonSecondaryPresentationOptions<"div">> = createComponent<ButtonSecondaryPresentationOptions>(({ as = "div", sentiment = "default", size = "large", className, icon, rightIcon, isDisabled, children, services, ...domProps }) => {
    const sentimentStyle = classNameForSentiment(sentiment);
    return (<ButtonThemeablePresentation {...domProps} as={as} className={withHighlightSol(cx("ButtonSecondaryPresentation", `ButtonSecondaryPresentation--sentiment${sentimentStyle}`, className), { type: "buildingBlock" })} size={size} isDisabled={isDisabled} icon={icon} rightIcon={rightIcon} services={services}>
                    {children}
                </ButtonThemeablePresentation>);
});
ButtonSecondaryPresentation.displayName = "ButtonSecondaryPresentation";
