import { DeprecatedValidatedTextInput } from "asana/web/ui/forms/text_input/deprecated_validated_text_input";
import PureComponent from "luna/web/framework/pure_component";
import * as Maybe from "luna/web/tsutil/maybe";
import React from "react";
export interface TextInputValidationInjectorProps {
    renderInput: (props: TextInputValidationInjectorRenderInputProps) => React.ReactElement;
    value: string;
    errorMessage: (isValidInput: boolean) => string | null | undefined;
    onBlur?: (() => void) | null;
    onValidChange: (value: string) => void;
    isValidInput: (value?: string) => boolean;
}
export interface TextInputValidationInjectorRenderInputProps {
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
    onBlur: (event: React.FocusEvent<HTMLInputElement>) => void;
    value: string;
}
export interface TextInputValidationInjectorState {
    value: string;
}
export class TextInputValidationInjector extends PureComponent<TextInputValidationInjectorProps, TextInputValidationInjectorState> {
    static readonly displayName = "TextInputValidationInjector";
    state: TextInputValidationInjectorState = {
        value: this.props.value,
    };
    componentDidUpdate(prevProps: TextInputValidationInjectorProps): void {
        if (prevProps.value === this.state.value && this.props.value !== this.state.value) {
            this.setState({ value: this.props.value });
        }
    }
    render(): React.ReactNode {
        return (<DeprecatedValidatedTextInput errorMessage={this.props.errorMessage(this.props.isValidInput(this.state.value)) || null} input={this.props.renderInput({
                onChange: this._onInputChange,
                onBlur: this._onInputBlur,
                value: this.state.value,
            })} defaultHasInteractedTrue/>);
    }
    private _onInputBlur = () => {
        this.setState({
            value: this.props.value,
        });
        if (Maybe.isSome(this.props.onBlur)) {
            this.props.onBlur();
        }
    };
    private _onInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const currentValue = event.target.value;
        this.setState({ value: currentValue }, () => {
            if (this.props.isValidInput(currentValue) && currentValue !== this.props.value) {
                this.props.onValidChange(currentValue);
            }
        });
    };
}
