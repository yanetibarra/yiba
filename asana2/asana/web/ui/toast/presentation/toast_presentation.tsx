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
export const supportedSentiments: string[] = [
    "success-strong",
    "warning-strong",
    "danger-strong",
    "beta-strong",
];
export type ToastPresentationSentiment = Extract<Sentiment, (typeof supportedSentiments)[number]>;
export interface ToastPresentationOptions<T extends TypesAs = DefaultElement> extends ToastThemeablePresentationOptions<T> {
    className?: string;
    services: UiServiceSet;
    sentiment: ToastPresentationSentiment;
    icon?: React.ReactElement;
    dismissButton?: React.ReactNode;
    undoButton?: React.ReactNode;
    children: React.ReactNode;
    maxLines?: MaxLines;
}
export type ToastPresentationProps<T extends TypesAs = DefaultElement> = TypesProps<ToastPresentationOptions<T>>;
export const ToastPresentation: Types<ToastPresentationOptions<"div">> = createComponent<ToastPresentationOptions>(({ className, children, sentiment, services, dismissButton, undoButton, icon, maxLines = 3, ...rest }) => {
    const message = (<Typography size="medium" color="weak" overflow="wrap" maxLines={maxLines}>
                    {children}
                </Typography>);
    const toastContents = icon ? (<HStack gap="spacing-8">
                    <div className="ToastPresentation-icon">{icon}</div>
                    {message}
                </HStack>) : (message);
    const topRow = dismissButton ? (<HStack gap="spacing-8" justify="space-between">
                    <div className="ToastPresentation--hasButtons">{toastContents}</div>
                    {dismissButton}
                </HStack>) : (toastContents);
    return (<ToastThemeablePresentation className={withHighlightSol(cx("ToastPresentation", `ToastPresentation--color${classNameForSentiment(sentiment)}`, className), { type: "buildingBlock" })} services={services} {...rest}>
                    {undoButton ? (<VStack gap="spacing-8">
                            {topRow}
                            <HStack justify="end">{undoButton}</HStack>
                        </VStack>) : (topRow)}
                </ToastThemeablePresentation>);
});
ToastPresentation.displayName = "ToastPresentation";
