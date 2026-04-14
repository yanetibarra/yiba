import { LegendBase } from "asana/web/ui/forms/checkable_inputs/legend_base";
import { LabelPresentation } from "asana/web/ui/forms/label/label_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface LegendProps extends React.HTMLAttributes<HTMLLegendElement> {
    className?: string;
}
export const Legend: React.ForwardRefComponent<HTMLLegendElement, LegendProps> = React.forwardRef(({ className, children, ...domProps }, ref) => {
    return (<LabelPresentation as={LegendBase} className={withHighlightSol(cx("Legend", className))} ref={ref} {...domProps}>
                {children}
            </LabelPresentation>);
});
Legend.displayName = "Legend";
