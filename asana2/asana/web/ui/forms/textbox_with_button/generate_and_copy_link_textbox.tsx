import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type { LunaUiEventWithLocation } from "asana/web/services/logging/logging_service";
import { UseButtonWithTimeout } from "asana/web/ui/buttons/hooks/use_button_with_timeout";
import type { ButtonElement } from "asana/web/ui/buttons/interfaces/button_prop_types";
import { type SecondaryButtonProps, SecondaryButton } from "asana/web/ui/buttons/secondary_button";
import { ReadOnlyTextboxWithActionButtons } from "asana/web/ui/forms/textbox_with_button/read_only_textbox_with_action_buttons";
import { CheckMiniIcon } from "asana/web/ui/icons/check_mini_icon";
import { LoadingIndicator } from "asana/web/ui/loading_indicator/loading_indicator";
import * as ClipboardHelpers from "asana/web/util/clipboard_helpers/index";
import PureComponent from "luna/web/framework/pure_component";
import * as Maybe from "luna/web/tsutil/maybe";
import React from "react";
export interface GenerateAndCopyLinkTextboxProps {
    className?: string;
    link: string | null | undefined;
    alternateText: string;
    isLoading: boolean;
    logEvent: LunaUiEventWithLocation;
    services: UiServiceSet;
    generateLink: () => void;
    onAfterCopyLink?: () => void;
    secondaryButton?: React.ReactElement<SecondaryButtonProps>;
    helperTextId: string;
    generateLinkButtonRef: React.RefObject<HTMLDivElement>;
    ariaLabel?: string;
}
export class GenerateAndCopyLinkTextbox extends PureComponent<GenerateAndCopyLinkTextboxProps, {}> {
    static readonly displayName = "GenerateAndCopyLinkTextbox";
    private _buttonWithTimeout = React.createRef<ButtonElement>();
    componentDidUpdate(prevProps: GenerateAndCopyLinkTextboxProps): void {
        if (!this._hasLink(prevProps) && this._hasLink(this.props)) {
            this._buttonWithTimeout?.current?.focus();
        }
    }
    render(): React.ReactNode {
        return (<div className="GenerateAndCopyLinkTextbox-textboxWrapper">
                {this._renderAccessibleTextbox()}
            </div>);
    }
    private _renderAccessibleTextbox() {
        const { tx } = this.props.services.localization;
        return (<ReadOnlyTextboxWithActionButtons className={this.props.className} text={Maybe.isSome(this.props.link) ? this.props.link : this.props.alternateText} ariaLabel={this.props.ariaLabel} isDisabled={!this._hasLink(this.props)} services={this.props.services} actionButtons={this._hasLink(this.props) ? (<>
                            <UseButtonWithTimeout render={buttonProps => (<SecondaryButton className="GenerateAndCopyLinkTextbox-copyLinkButton" size="medium" {...buttonProps}/>)} ref={this._buttonWithTimeout} labelAtRest={tx("Copy link")} iconWhenClicked={<CheckMiniIcon />} labelWhenClicked={tx("Link copied")} aria-describedby={this.props.helperTextId} onClick={this._onCopyButtonClick} services={this.props.services}/>
                            {this.props.secondaryButton ? this.props.secondaryButton : null}
                        </>) : (<>
                            <SecondaryButton className="GenerateAndCopyLinkTextbox-generateLinkButton" ref={this.props.generateLinkButtonRef} icon={this.props.isLoading ? (<LoadingIndicator size="small"/>) : undefined} aria-describedby={this.props.isLoading ? undefined : this.props.helperTextId} size="medium" isDisabled={this.props.isLoading} tabIndex={0} onClick={this.props.generateLink} services={this.props.services}>
                                {this.props.isLoading ? tx("Creating link") : tx("Create link")}
                            </SecondaryButton>
                        </>)}/>);
    }
    private _hasLink(props: GenerateAndCopyLinkTextboxProps) {
        return !props.isLoading && Maybe.isSome(props.link);
    }
    private _onCopyButtonClick = (event: React.MouseEvent) => {
        if (Maybe.isSome(this.props.link)) {
            ClipboardHelpers.copyTextToClipboard(this.props.link, this.props.services.document);
            if (this.props.onAfterCopyLink) {
                this.props.onAfterCopyLink();
            }
        }
        event.stopPropagation();
    };
}
