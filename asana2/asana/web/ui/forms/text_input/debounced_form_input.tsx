import { type DebouncedInputRenderInput, type DebouncedInputProps, DebouncedInput, } from "asana/web/ui/forms/text_input/debounced_input";
import PureComponent from "luna/web/framework/pure_component";
import React from "react";
export type DebouncedFormInputRenderInput = (onInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void, value: string, onBlur: () => void) => React.ReactNode;
export interface DebouncedFormInputProps extends Omit<DebouncedInputProps<string>, "renderInput"> {
    renderInput: DebouncedFormInputRenderInput;
}
export class DebouncedFormInput extends PureComponent<DebouncedFormInputProps, {}> {
    static readonly displayName = "DebouncedFormInput";
    private _debouncedInput!: DebouncedInput;
    render(): React.ReactNode {
        return (<DebouncedInput {...this.props} renderInput={this._wrappedRenderInput()} ref={debouncedInput => (this._debouncedInput = debouncedInput!)}/>);
    }
    value(): string {
        return this._debouncedInput.value();
    }
    private _wrappedRenderInput(): DebouncedInputRenderInput<string> {
        return (onInputChange, value, onBlur) => this.props.renderInput(e => onInputChange(e.target.value), value, onBlur);
    }
}
