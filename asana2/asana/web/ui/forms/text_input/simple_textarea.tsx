import { type BaseTextareaProps, BaseTextarea } from "asana/web/ui/forms/text_input/base_textarea";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface SimpleTextareaProps extends BaseTextareaProps {
    className?: string;
    dynamic?: boolean;
    invalid?: boolean;
}
export const SimpleTextarea: React.ForwardRefComponent<HTMLTextAreaElement, SimpleTextareaProps> = React.forwardRef<HTMLTextAreaElement, SimpleTextareaProps>(({ className, dynamic = false, invalid = false, ...textareaProps }: SimpleTextareaProps, ref: React.Ref<HTMLTextAreaElement>) => {
    return (<BaseTextarea ref={ref} className={withHighlightSol(cx({
            "SimpleTextarea--dynamic": dynamic,
            "SimpleTextarea--invalid": invalid,
        }, "SimpleTextarea", className))} {...textareaProps}/>);
});
SimpleTextarea.displayName = "SimpleTextarea";
