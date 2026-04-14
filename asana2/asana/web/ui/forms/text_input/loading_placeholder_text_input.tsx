import type { TextInputInputSize } from "asana/web/ui/forms/text_input/text_input";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface LoadingPlaceholderTextInputProps {
    className?: string;
    inputSize?: TextInputInputSize;
}
export const LoadingPlaceholderTextInput: React.ForwardRefComponent<HTMLDivElement, LoadingPlaceholderTextInputProps> = pureComponent(React.forwardRef<HTMLDivElement, LoadingPlaceholderTextInputProps>(({ className, inputSize = "medium" }, ref) => {
    return (<div className={withHighlightSol(cx("LoadingPlaceholderTextInput", `LoadingPlaceholderTextInput--${inputSize}`, className))} ref={ref}/>);
}));
LoadingPlaceholderTextInput.displayName = "LoadingPlaceholderTextInput";
