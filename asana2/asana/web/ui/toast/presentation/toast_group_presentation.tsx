import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesAs, TypesProps } from "asana/web/ui/base/types";
import { classNameForSentiment, type Sentiment } from "asana/web/ui/colors/sentiment_helpers";
import { Scrollable } from "asana/web/ui/scrollable/scrollable";
import { HStack } from "asana/web/ui/stack/h_stack";
import { VStack } from "asana/web/ui/stack/v_stack";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { ToastThemeablePresentation, type ToastThemeablePresentationOptions, } from "asana/web/ui/toast/presentation/toast_themeable_presentation";
import cx from "asana/web/ui/util/class_names";
import * as React from "react";
type DefaultElement = "div";
export const supportedSentiments: string[] = ["warning-strong", "default"];
export type ToastGroupPresentationSentiment = Extract<Sentiment, (typeof supportedSentiments)[number]>;
export interface ToastGroupPresentationOptions<T extends TypesAs = DefaultElement> extends ToastThemeablePresentationOptions<T> {
    className?: string;
    services: UiServiceSet;
    sentiment: ToastGroupPresentationSentiment;
    title: React.ReactNode;
    isExpanded: boolean;
    dismissButton?: React.ReactNode;
    toggleButton?: React.ReactNode;
    children: React.ReactNode;
}
export type ToastGroupPresentationProps<T extends TypesAs = DefaultElement> = TypesProps<ToastGroupPresentationOptions<T>>;
export const ToastGroupPresentation: Types<ToastGroupPresentationOptions<"div">> = createComponent<ToastGroupPresentationOptions>(({ className, children, sentiment, services, dismissButton, toggleButton, isExpanded, title, ...rest }) => {
    return (<ToastThemeablePresentation className={withHighlightSol(cx("ToastGroupPresentation", `ToastGroupPresentation--color${classNameForSentiment(sentiment)}`, className), { type: "buildingBlock" })} services={services} {...rest}>
                    <VStack>
                        <HStack className={cx({ "ToastGroupPresentation-header--expanded": isExpanded }, "ToastGroupPresentation-header")} align="center" justify="space-between">
                            <div className="ToastGroupPresentation-title">{title}</div>
                            <HStack className="ToastGroupPresentation-headerActions" align="center">
                                {toggleButton}
                                {dismissButton}
                            </HStack>
                        </HStack>
                        <Scrollable className={cx({
            "ToastGroupPresentation-messageContainer--expanded": isExpanded,
            "ToastGroupPresentation-messageContainer--collapsed": !isExpanded,
        }, "ToastGroupPresentation-messageContainer")} services={services}>
                            <VStack as="ul" className="ToastGroupPresentation-messages" gap="spacing-16">
                                {children}
                            </VStack>
                        </Scrollable>
                    </VStack>
                </ToastThemeablePresentation>);
});
ToastGroupPresentation.displayName = "ToastGroupPresentation";
