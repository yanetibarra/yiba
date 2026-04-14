import { type TextInputBaseProps, TextInputBase, } from "asana/web/ui/forms/text_input/text_input_base";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export type SizedTextInputInputSize = "small" | "medium";
export interface SizedTextInputProps extends Omit<TextInputBaseProps, "size"> {
    className?: string;
    inputSize?: SizedTextInputInputSize;
}
export const SizedTextInput: React.ForwardRefComponent<HTMLInputElement, SizedTextInputProps> = React.forwardRef<HTMLInputElement, SizedTextInputProps>(({ className, inputSize = "medium", ...inputProps }: SizedTextInputProps, ref: React.Ref<HTMLInputElement>) => {
    return (<TextInputBase ref={ref} className={withHighlightSol(cx("SizedTextInput", `SizedTextInput--${inputSize}`, className))} {...inputProps}/>);
});
SizedTextInput.displayName = "SizedTextInput";
