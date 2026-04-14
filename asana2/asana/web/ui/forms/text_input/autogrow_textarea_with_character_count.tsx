import { ErrorText } from "asana/web/ui/forms/error_text";
import { type AutogrowTextareaProps, AutogrowTextarea, } from "asana/web/ui/forms/text_input/autogrow_textarea";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { BlockText } from "asana/web/ui/typography/block_text";
import cx from "asana/web/ui/util/class_names";
import PureComponent from "luna/web/framework/pure_component";
import React from "react";
export interface AutogrowTextareaWithCharacterCountProps extends AutogrowTextareaProps {
    className?: string;
    value: string;
    maxCharCount: number;
}
export interface AutogrowTextareaWithCharacterCountState {
    showMaxCharCountError: boolean;
}
export class AutogrowTextareaWithCharacterCount extends PureComponent<AutogrowTextareaWithCharacterCountProps, {}> {
    static readonly displayName = "AutogrowTextareaWithCharacterCount";
    state: AutogrowTextareaWithCharacterCountState = { showMaxCharCountError: false };
    render(): React.ReactNode {
        return (<div className={withHighlightSol(cx({
                "AutogrowTextareaWithCharacterCount-disabled": !!this.props.disabled,
                "AutogrowTextareaWithCharacterCount--invalid": !!this.props.invalid || this.state.showMaxCharCountError,
            }, "AutogrowTextareaWithCharacterCount", this.props.className))}>
                {this._renderInviteMessage()}
                {this._renderCharCount()}
            </div>);
    }
    private _renderInviteMessage() {
        const { maxCharCount, ...autoGrowTextAreaProps } = this.props;
        return (<AutogrowTextarea {...autoGrowTextAreaProps} aria-labelledby="autogrow_textarea_with_character_count_character_count" className="AutogrowTextareaWithCharacterCount-textarea" onChange={this._onInputChange}/>);
    }
    private _renderCharCount() {
        const message = this.props.services.localization.tx("{characterCount}/{maxCharacterCount} characters", {
            characterCount: this.props.value.length,
            maxCharacterCount: this.props.maxCharCount,
        });
        if (this.state.showMaxCharCountError) {
            return (<ErrorText align="right" id="autogrow_textarea_with_character_count_character_count" size="small">
                    {message}
                </ErrorText>);
        }
        return (<BlockText align="right" color="weak" id="autogrow_textarea_with_character_count_character_count" size="small">
                {message}
            </BlockText>);
    }
    private _onInputChange = (event: React.FormEvent) => {
        const eventTarget = event.target as HTMLInputElement;
        if (this.state.showMaxCharCountError && !this._hasReachedMaxCharCount(eventTarget.value)) {
            this.setState({ showMaxCharCountError: false });
        }
        else if (this._hasReachedMaxCharCount(eventTarget.value)) {
            this.setState({ showMaxCharCountError: true });
        }
        const inputValue = eventTarget.value.slice(0, this.props.maxCharCount);
        eventTarget.value = inputValue;
        this.props.onChange(event);
    };
    private _hasReachedMaxCharCount = (value: string) => {
        return value.length > this.props.maxCharCount;
    };
}
