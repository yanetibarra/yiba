import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { TextInputBase } from "asana/web/ui/forms/text_input/text_input_base";
import { TextboxWithButtonAndTimeout } from "asana/web/ui/forms/textbox_with_button/textbox_with_button_and_timeout";
import * as ClipboardHelpers from "asana/web/util/clipboard_helpers/index";
import PureComponent from "luna/web/framework/pure_component";
import * as Maybe from "luna/web/tsutil/maybe";
import React from "react";
export interface CopyTextboxProps {
    className?: string;
    text: string | null | undefined;
    defaultText?: React.ReactNode;
    confirmationText?: React.ReactNode;
    onClick?: () => void;
    onTextboxClick?: () => void;
    services: UiServiceSet;
}
export class CopyTextbox extends PureComponent<CopyTextboxProps, {}> {
    static readonly displayName = "CopyTextbox";
    render(): React.ReactNode {
        const { tx } = this.props.services.localization;
        return (<TextboxWithButtonAndTimeout className={this.props.className} alternateChildren={this.props.confirmationText ?? tx("Copied [verb]")} displayElement={this._renderDisplayElement()} onTextboxClick={this._onTextboxClick} onButtonClick={this._onCopyButtonClick} isButtonDisabled={!this._isLoaded(this.props.text)} services={this.props.services}>
                {this.props.defaultText ?? tx("Copy [verb]")}
            </TextboxWithButtonAndTimeout>);
    }
    private _onTextboxClick = () => {
        if (this.props.onTextboxClick) {
            this.props.onTextboxClick();
        }
        if (Maybe.isSome(this.props.text)) {
            ClipboardHelpers.copyTextToClipboard(this.props.text, this.props.services.document);
        }
    };
    private _onCopyButtonClick = (event: React.MouseEvent) => {
        if (this.props.onClick) {
            this.props.onClick();
        }
        if (Maybe.isSome(this.props.text)) {
            ClipboardHelpers.copyTextToClipboard(this.props.text, this.props.services.document);
        }
        event.stopPropagation();
    };
    private _isLoaded(text: string | null | undefined): text is string {
        return Maybe.isSome(text);
    }
    private _renderDisplayElement() {
        if (this._isLoaded(this.props.text)) {
            return (<TextInputBase className="CopyTextbox-text" value={this.props.text} services={this.props.services}/>);
        }
        else {
            return <div className="CopyTextbox-loadingPlaceholder"/>;
        }
    }
}
