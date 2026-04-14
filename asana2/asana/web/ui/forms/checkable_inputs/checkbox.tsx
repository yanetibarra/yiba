import { type CheckboxBaseProps, CheckboxBase, } from "asana/web/ui/forms/checkable_inputs/checkbox_base";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface CheckboxProps extends CheckboxBaseProps {
    onChange: React.ChangeEventHandler<HTMLInputElement>;
    className?: string;
}
export const Checkbox: React.ForwardRefComponent<HTMLInputElement, CheckboxProps> = React.forwardRef<HTMLInputElement, CheckboxProps>(({ className, services, ...baseProps }, ref) => {
    return (<CheckboxBase className={withHighlightSol(cx("Checkbox", className))} {...baseProps} services={services} ref={ref}/>);
});
Checkbox.displayName = "Checkbox";
