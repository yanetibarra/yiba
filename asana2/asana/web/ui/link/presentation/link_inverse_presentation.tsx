import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesProps } from "asana/web/ui/base/types";
import { classNameForSentiment, type Sentiment } from "asana/web/ui/colors/sentiment_helpers";
import type { LinkThemeablePresentationElementName, LinkThemeablePresentationOptions, } from "asana/web/ui/link/presentation/link_themeable_presentation";
import { LinkThemeablePresentation } from "asana/web/ui/link/presentation/link_themeable_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
export const supportedSentiments = ["default"] as const;
export type LinkInversePresentationSentiment = Extract<Sentiment, (typeof supportedSentiments)[number]>;
export type LinkInversePresentationOptions<T extends LinkThemeablePresentationElementName = "span"> = LinkThemeablePresentationOptions<T> & {
    className?: string;
    children?: React.ReactNode;
    sentiment?: LinkInversePresentationSentiment;
    alwaysUnderline?: boolean;
};
export type LinkInversePresentationProps<T extends LinkThemeablePresentationElementName = "span"> = TypesProps<LinkInversePresentationOptions<T>>;
export const LinkInversePresentation: Types<LinkInversePresentationOptions<"span">> = pureComponent(createComponent<LinkInversePresentationOptions>(({ className, sentiment = "default", alwaysUnderline = true, children, as = "span", ...domProps }) => {
    const sentimentStyle = classNameForSentiment(sentiment);
    return (<LinkThemeablePresentation {...domProps} as={as} className={withHighlightSol(cx("LinkInversePresentation", `LinkInversePresentation--sentiment${sentimentStyle}`, className), { type: "buildingBlock" })} alwaysUnderline={alwaysUnderline}>
                    {children}
                </LinkThemeablePresentation>);
}));
