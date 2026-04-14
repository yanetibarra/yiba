import { type RadioBaseProps, RadioBase } from "asana/web/ui/forms/checkable_inputs/radio_base";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface RadioProps extends RadioBaseProps {
    className?: string;
}
export const Radio: React.ForwardRefComponent<HTMLInputElement, RadioProps> = React.forwardRef<HTMLInputElement, RadioProps>(({ className, ...baseProps }: RadioProps, ref: React.Ref<HTMLInputElement>) => {
    return (<RadioBase className={withHighlightSol(cx("Radio", className))} {...baseProps} ref={ref}/>);
});
Radio.displayName = "Radio";
