import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesProps } from "asana/web/ui/base/types";
import { classNameForSentiment, type Sentiment } from "asana/web/ui/colors/sentiment_helpers";
import type { LinkThemeablePresentationElementName, LinkThemeablePresentationOptions, } from "asana/web/ui/link/presentation/link_themeable_presentation";
import { LinkThemeablePresentation } from "asana/web/ui/link/presentation/link_themeable_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
export const supportedSentiments = ["selected", "upsell", "danger"] as const;
export type LinkPrimaryPresentationSentiment = Extract<Sentiment, (typeof supportedSentiments)[number]>;
export type LinkPrimaryPresentationOptions<T extends LinkThemeablePresentationElementName = "span"> = LinkThemeablePresentationOptions<T> & {
    className?: string;
    children?: React.ReactNode;
    sentiment?: LinkPrimaryPresentationSentiment;
    alwaysUnderline?: boolean;
};
export type LinkPrimaryPresentationProps<T extends LinkThemeablePresentationElementName = "span"> = TypesProps<LinkPrimaryPresentationOptions<T>>;
export const LinkPrimaryPresentation: Types<LinkPrimaryPresentationOptions<"span">> = pureComponent(createComponent<LinkPrimaryPresentationOptions>(({ className, sentiment = "selected", alwaysUnderline = false, children, as = "span", ...domProps }) => {
    const sentimentStyle = classNameForSentiment(sentiment);
    return (<LinkThemeablePresentation {...domProps} as={as} className={withHighlightSol(cx("LinkPrimaryPresentation", `LinkPrimaryPresentation--sentiment${sentimentStyle}`, className), { type: "buildingBlock" })} alwaysUnderline={alwaysUnderline}>
                    {children}
                </LinkThemeablePresentation>);
}));
