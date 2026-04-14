import { type SizedTextInputInputSize, type SizedTextInputProps, SizedTextInput, } from "asana/web/ui/forms/text_input/sized_text_input";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export type DynamicTextInputInputSize = SizedTextInputInputSize;
export interface DynamicTextInputProps extends SizedTextInputProps {
    className?: string;
    invalid?: boolean;
    inputSize?: DynamicTextInputInputSize;
}
export const DynamicTextInput: React.ForwardRefComponent<HTMLInputElement, DynamicTextInputProps> = React.forwardRef<HTMLInputElement, DynamicTextInputProps>(({ className, invalid = false, inputSize = "medium", ...inputProps }: DynamicTextInputProps, ref: React.Ref<HTMLInputElement>) => {
    return (<SizedTextInput ref={ref} className={withHighlightSol(cx({
            "DynamicTextInput--invalid": invalid,
        }, "DynamicTextInput", `DynamicTextInput--${inputSize}`, className))} inputSize={inputSize} {...inputProps}/>);
});
DynamicTextInput.displayName = "DynamicTextInput";
