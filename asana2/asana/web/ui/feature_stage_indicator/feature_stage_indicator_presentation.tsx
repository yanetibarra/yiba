import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type { LunaUiEventWithLocation } from "asana/web/services/logging/logging_service";
import { InverseLink } from "asana/web/ui/link/inverse_link";
import { SecondaryLink } from "asana/web/ui/link/secondary_link";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import PureComponent from "luna/web/framework/pure_component";
import React from "react";
export enum FeatureStageIndicatorType {
    New,
    Beta,
    Alpha,
    ComingSoon
}
export interface PresentationFeedbackProps {
    feedbackUrl: string;
    feedbackLinkText?: string;
    showFeedbackPrompt?: boolean;
}
export interface FeatureStageIndicatorPresentationProps {
    className?: string;
    type?: FeatureStageIndicatorType | null;
    feedbackProps?: PresentationFeedbackProps;
    typeText?: string;
    chatUrl?: string;
    learnMoreUrl?: string;
    isInverse?: boolean;
    logEvent: LunaUiEventWithLocation;
    services: UiServiceSet;
}
export class FeatureStageIndicatorPresentation extends PureComponent<FeatureStageIndicatorPresentationProps, {}> {
    static readonly displayName = "FeatureStageIndicatorPresentation";
    render(): React.ReactNode {
        const typeToRender = this.props.type ?? null;
        const shouldRenderType = typeToRender !== null;
        return (<span className={withHighlightSol(cx({
                "FeatureStageIndicatorPresentation--withoutCustomTypeText": !this.props.typeText,
            }, "FeatureStageIndicatorPresentation", this.props.className))}>
                {shouldRenderType ? (<span className={this._classNameForType(typeToRender!)}>
                        {this._renderTextForType(typeToRender!, this.props.typeText)}
                    </span>) : null}
                {this._maybeRenderFeedbackUrl(shouldRenderType)}
                {this.props.chatUrl ? (<SecondaryLink className="FeatureStageIndicatorPresentation-secondaryLink" href={this.props.chatUrl} openInNewWindow onClick={this._logChatLinkClicked} services={this.props.services}>
                        {this.props.services.localization.tx("Chat with us")}
                    </SecondaryLink>) : null}
                {this.props.learnMoreUrl ? (<SecondaryLink className="FeatureStageIndicatorPresentation-secondaryLink" href={this.props.learnMoreUrl} openInNewWindow onClick={this._logLearnMoreLinkClicked} services={this.props.services}>
                        {this.props.services.localization.tx("Learn more")}
                    </SecondaryLink>) : null}
            </span>);
    }
    private _maybeRenderFeedbackUrl(shouldRenderType: boolean) {
        if (!this.props.feedbackProps) {
            return null;
        }
        if (this.props.feedbackProps.showFeedbackPrompt === false) {
            return null;
        }
        if (this.props.isInverse) {
            return (<InverseLink className={cx({
                    "FeatureStageIndicatorPresentation-inverseFeedbackLink--withType": shouldRenderType,
                    "FeatureStageIndicatorPresentation-inverseFeedbackLink--withoutType": !shouldRenderType,
                }, "FeatureStageIndicatorPresentation-inverseFeedbackLink")} href={this.props.feedbackProps.feedbackUrl} openInNewWindow onClick={this._logFeedbackLinkClicked} services={this.props.services}>
                    {this.props.feedbackProps.feedbackLinkText
                    ? this.props.feedbackProps.feedbackLinkText
                    : this.props.services.localization.tx("Send feedback")}
                </InverseLink>);
        }
        return (<SecondaryLink className={cx({
                "FeatureStageIndicatorPresentation-feedbackLink--withType": shouldRenderType,
                "FeatureStageIndicatorPresentation-feedbackLink--withoutType": !shouldRenderType,
            }, "FeatureStageIndicatorPresentation-feedbackLink")} href={this.props.feedbackProps.feedbackUrl} onClick={this._logFeedbackLinkClicked} openInNewWindow services={this.props.services}>
                {this.props.feedbackProps.feedbackLinkText
                ? this.props.feedbackProps.feedbackLinkText
                : this.props.services.localization.tx("Send feedback")}
            </SecondaryLink>);
    }
    private _renderTextForType(type: FeatureStageIndicatorType, typeText?: string) {
        if (typeText) {
            return typeText;
        }
        switch (type) {
            case FeatureStageIndicatorType.Alpha:
                return this.props.services.localization.tx("Alpha [noun]");
            case FeatureStageIndicatorType.Beta:
                return this.props.services.localization.tx("Beta [noun]");
            case FeatureStageIndicatorType.New:
                return this.props.services.localization.tx("New [adj]");
            case FeatureStageIndicatorType.ComingSoon:
                return this.props.services.localization.tx("Coming soon");
        }
    }
    private _classNameForType(type: FeatureStageIndicatorType) {
        switch (type) {
            case FeatureStageIndicatorType.Alpha:
                return cx({
                    "FeatureStageIndicatorPresentation-alphaText--inverse": !!this.props.isInverse,
                }, "FeatureStageIndicatorPresentation-alphaText");
            case FeatureStageIndicatorType.Beta:
                return cx({
                    "FeatureStageIndicatorPresentation-betaText--inverse": !!this.props.isInverse,
                }, "FeatureStageIndicatorPresentation-betaText");
            case FeatureStageIndicatorType.New:
                return "FeatureStageIndicatorPresentation-newText";
            case FeatureStageIndicatorType.ComingSoon:
                return "FeatureStageIndicatorPresentation-comingSoonText";
        }
    }
    private _logFeedbackLinkClicked = () => {
        this.props.services.logger.buildAndLogUserActionEvent({
            ...this.props.logEvent,
            action: "FeedbackLinkClicked",
            url: this.props.feedbackProps?.feedbackUrl,
        });
    };
    private _logChatLinkClicked = () => {
        this.props.services.logger.buildAndLogUserActionEvent({
            ...this.props.logEvent,
            action: "ChatLinkClicked",
            url: this.props.chatUrl,
        });
    };
    private _logLearnMoreLinkClicked = () => {
        this.props.services.logger.buildAndLogUserActionEvent({
            ...this.props.logEvent,
            action: "LearnMoreClicked",
            url: this.props.learnMoreUrl,
        });
    };
}
