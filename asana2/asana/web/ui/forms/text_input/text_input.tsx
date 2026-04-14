import { Border, useSolPlaygroundTuningContext, } from "asana/web/sol_playground/context/sol_playground_tuning_context";
import { type SizedTextInputInputSize, type SizedTextInputProps, SizedTextInput, } from "asana/web/ui/forms/text_input/sized_text_input";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export type TextInputInputSize = SizedTextInputInputSize;
export interface TextInputProps extends SizedTextInputProps {
    className?: string;
    invalid?: boolean;
    inputSize?: TextInputInputSize;
}
export const TextInput: React.ForwardRefComponent<HTMLInputElement, TextInputProps> = React.forwardRef<HTMLInputElement, TextInputProps>(({ className, invalid = false, inputSize = "medium", ...inputProps }: TextInputProps, ref: React.Ref<HTMLInputElement>) => {
    const solPlaygroundTuningContext = useSolPlaygroundTuningContext();
    return (<SizedTextInput ref={ref} className={withHighlightSol(cx({
            "TextInput--invalid": invalid,
            "TextInput--playgroundBorderRadiusSoft": solPlaygroundTuningContext?.border === Border.Soft,
            "TextInput--playgroundBorderRadiusSharp": solPlaygroundTuningContext?.border === Border.Sharp,
        }, "TextInput", `TextInput--${inputSize}`, className))} inputSize={inputSize} {...inputProps}/>);
});
TextInput.displayName = "TextInput";
export const INVALID_CLASS = "TextInput--invalid";
