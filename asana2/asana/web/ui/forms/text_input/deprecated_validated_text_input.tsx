import { ScreenReaderOnly } from "asana/web/ui/a11y/screen_reader_only";
import { ErrorText } from "asana/web/ui/forms/error_text";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { BlockText } from "asana/web/ui/typography/block_text";
import cx from "asana/web/ui/util/class_names";
import * as UniqueId from "asana/web/ui/util/unique_id";
import PureComponent from "luna/web/framework/pure_component";
import React from "react";
export const MESSAGE_CLASS_NAME = "ValidatedTextInput-message";
export const DIV_CONTAINER_CLASS_NAME = "ValidatedTextInput-inputContainer";
export const ICON_CLASS_NAME = "ValidatedTextInput-icon";
export const INPUT_CLASS_NAME = "ValidatedTextInput-input";
export interface DeprecatedValidatedTextInputValidatedElementProps {
    className?: string;
    onChange?: (value: any) => void;
    onBlur?: React.FocusEventHandler;
    onFocus?: React.FocusEventHandler;
    "aria-errormessage"?: string;
    "aria-required"?: boolean;
    "aria-invalid"?: boolean;
}
export interface DeprecatedValidatedTextInputProps {
    input: React.ReactElement<DeprecatedValidatedTextInputValidatedElementProps>;
    fieldName?: string;
    isRequired?: boolean;
    className?: string;
    errorMessageClassName?: string;
    errorMessage?: React.ReactNode;
    helperMessage?: React.ReactNode;
    defaultHasInteractedTrue?: boolean;
    onBlur?: (() => void) | null;
}
export interface DeprecatedValidatedTextInputState {
    userHasInteracted?: boolean;
}
export class DeprecatedValidatedTextInput extends PureComponent<DeprecatedValidatedTextInputProps, DeprecatedValidatedTextInputState> {
    static readonly displayName = "DeprecatedValidatedTextInput";
    private _errorId = UniqueId.claim();
    state: DeprecatedValidatedTextInputState = {
        userHasInteracted: this.props.defaultHasInteractedTrue,
    };
    render(): React.ReactNode {
        return (<div className={withHighlightSol(cx({
                "ValidatedTextInput--invalid": this._shouldShowErrorMessage(),
            }, "ValidatedTextInput", this.props.className), { type: "deprecated" })}>
                <div className={DIV_CONTAINER_CLASS_NAME}>{this._renderInput()}</div>
                {this._renderMessage()}
            </div>);
    }
    private _shouldShowErrorMessage() {
        return !!this.state.userHasInteracted && !!this.props.errorMessage;
    }
    private _renderMessage() {
        if (this._shouldShowErrorMessage()) {
            return (<ErrorText id={this._errorId} className={cx(MESSAGE_CLASS_NAME, this.props.errorMessageClassName)}>
                    {this.props.errorMessage}
                    {this.props.fieldName && (<ScreenReaderOnly as="span">: {this.props.fieldName}</ScreenReaderOnly>)}
                </ErrorText>);
        }
        if (this.props.helperMessage) {
            return (<BlockText className={MESSAGE_CLASS_NAME} color="weak" size="small">
                    {this.props.helperMessage}
                </BlockText>);
        }
        return null;
    }
    private _renderInput() {
        const inputElement = this.props.input;
        return React.cloneElement(inputElement, {
            className: cx(INPUT_CLASS_NAME, inputElement.props.className),
            "aria-errormessage": this._shouldShowErrorMessage() ? this._errorId : undefined,
            "aria-required": this.props.isRequired,
            "aria-invalid": this._shouldShowErrorMessage(),
            onBlur: this._onBlur,
            onChange: this._onChange,
        });
    }
    private _onBlur = (event: React.FocusEvent<HTMLInputElement>) => {
        this.setState({ userHasInteracted: true });
        const originalInputProps = this.props.input.props;
        if (originalInputProps.onBlur) {
            originalInputProps.onBlur(event);
        }
        if (this.props.onBlur) {
            this.props.onBlur();
        }
    };
    private _onChange = (event: any) => {
        this.setState({ userHasInteracted: true });
        const originalInputProps = this.props.input.props;
        if (originalInputProps.onChange) {
            originalInputProps.onChange(event);
        }
    };
}
