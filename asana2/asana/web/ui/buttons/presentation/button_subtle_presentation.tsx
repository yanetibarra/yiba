import { useSolPlaygroundTuningContext } from "asana/web/sol_playground/context/sol_playground_tuning_context";
import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesProps } from "asana/web/ui/base/types";
import { ButtonThemeablePresentation, type ButtonThemeablePresentationOptions, type ButtonThemeablePresentationElementName, } from "asana/web/ui/buttons/presentation/button_themeable_presentation";
import { classNameForSentiment, type Sentiment } from "asana/web/ui/colors/sentiment_helpers";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
export type ButtonSubtlePresentationSize = "small" | "medium" | "large";
export const supportedSentiments = ["default", "upsell"] as const;
export type ButtonSubtlePresentationSentiment = Extract<Sentiment, (typeof supportedSentiments)[number]>;
export type ButtonSubtlePresentationOptions<T extends ButtonThemeablePresentationElementName = "div"> = Pick<ButtonThemeablePresentationOptions<T>, "as" | "icon" | "rightIcon" | "isDisabled" | "isExpanded" | "children" | "services"> & {
    className?: string;
    sentiment?: ButtonSubtlePresentationSentiment;
    size?: ButtonSubtlePresentationSize;
};
export type ButtonSubtlePresentationProps<T extends ButtonThemeablePresentationElementName = "div"> = TypesProps<ButtonSubtlePresentationOptions<T>>;
export const ButtonSubtlePresentation: Types<ButtonSubtlePresentationOptions<"div">> = createComponent<ButtonSubtlePresentationOptions>(({ as = "div", sentiment = "default", size = "large", className, icon, rightIcon, isDisabled, children, services, ...domProps }) => {
    const sentimentStyle = classNameForSentiment(sentiment);
    const solPlaygroundTuningContext = useSolPlaygroundTuningContext();
    return (<ButtonThemeablePresentation {...domProps} as={as} className={withHighlightSol(cx({
            "ButtonSubtlePresentation--solPlaygroundLighterText": solPlaygroundTuningContext?.lighterButtonText,
        }, "ButtonSubtlePresentation", `ButtonSubtlePresentation--sentiment${sentimentStyle}`, isDisabled && "ButtonSubtlePresentation--disabled", !isDisabled && "ButtonSubtlePresentation--enabled", className), { type: "buildingBlock" })} size={size} isDisabled={isDisabled} icon={icon} rightIcon={rightIcon} services={services}>
                    {children}
                </ButtonThemeablePresentation>);
});
ButtonSubtlePresentation.displayName = "ButtonSubtlePresentation";
