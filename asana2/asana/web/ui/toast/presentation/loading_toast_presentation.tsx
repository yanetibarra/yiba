import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesAs, TypesProps } from "asana/web/ui/base/types";
import { classNameForSentiment, type Sentiment } from "asana/web/ui/colors/sentiment_helpers";
import { HStack } from "asana/web/ui/stack/h_stack";
import { VStack } from "asana/web/ui/stack/v_stack";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { ToastThemeablePresentation, type ToastThemeablePresentationOptions, } from "asana/web/ui/toast/presentation/toast_themeable_presentation";
import { Typography } from "asana/web/ui/typography/typography";
import cx from "asana/web/ui/util/class_names";
export type MaxLines = 2 | 3 | 6;
type DefaultElement = "div";
export const supportedSentiments: string[] = ["success-strong"];
export type LoadingToastPresentationSentiment = Extract<Sentiment, (typeof supportedSentiments)[number]>;
export interface LoadingToastPresentationOptions<T extends TypesAs = DefaultElement> extends ToastThemeablePresentationOptions<T> {
    className?: string;
    services: UiServiceSet;
    sentiment: LoadingToastPresentationSentiment;
    loadingIndicator: React.ReactElement | null;
    dismissButton?: React.ReactNode;
    undoButton?: React.ReactNode;
    children: React.ReactNode;
    maxLines?: MaxLines;
}
export type LoadingToastPresentationProps<T extends TypesAs = DefaultElement> = TypesProps<LoadingToastPresentationOptions<T>>;
export const LoadingToastPresentation: Types<LoadingToastPresentationOptions<"div">> = createComponent<LoadingToastPresentationOptions>(({ className, children, sentiment, services, dismissButton, undoButton, loadingIndicator, maxLines = 3, ...rest }) => {
    const message = (<Typography className="LoadingToastPresentation-message" size="medium" color="weak" overflow="wrap" maxLines={maxLines}>
                    {children}
                </Typography>);
    const toastContents = loadingIndicator ? (<HStack gap="spacing-8">
                    <div className="LoadingToastPresentation-loadingIndicator">
                        {loadingIndicator}
                    </div>
                    {message}
                </HStack>) : (message);
    const topRow = dismissButton ? (<HStack gap="spacing-8" justify="space-between">
                    {toastContents}
                    {dismissButton}
                </HStack>) : (toastContents);
    return (<ToastThemeablePresentation className={withHighlightSol(cx("LoadingToastPresentation", `LoadingToastPresentation--color${classNameForSentiment(sentiment)}`, className), { type: "buildingBlock" })} services={services} {...rest}>
                    {undoButton ? (<VStack gap="spacing-8">
                            {topRow}
                            <HStack justify="end">{undoButton}</HStack>
                        </VStack>) : (topRow)}
                </ToastThemeablePresentation>);
});
LoadingToastPresentation.displayName = "LoadingToastPresentation";
