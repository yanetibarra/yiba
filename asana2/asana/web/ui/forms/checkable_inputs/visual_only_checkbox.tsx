import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { AriaHidden } from "asana/web/ui/a11y/aria_hidden";
import { Checkbox } from "asana/web/ui/forms/checkable_inputs/checkbox";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface VisualOnlyCheckboxProps {
    className?: string;
    isIndeterminate?: boolean;
    checked: boolean;
    disabled?: boolean;
    services: UiServiceSet;
}
export const VisualOnlyCheckbox: React.ForwardRefComponent<HTMLInputElement, VisualOnlyCheckboxProps> = React.forwardRef<HTMLInputElement, VisualOnlyCheckboxProps>(({ className, checked, disabled, isIndeterminate, services }, ref) => {
    return (<AriaHidden as="div" className={withHighlightSol(cx("VisualOnlyCheckbox", className))} ref={(node: HTMLDivElement) => node && node.setAttribute("inert", "")}>
                <Checkbox checked={checked} disabled={disabled} isIndeterminate={isIndeterminate} onChange={() => { }} services={services} aria-hidden tabIndex={-1} ref={ref}/>
            </AriaHidden>);
});
VisualOnlyCheckbox.displayName = "VisualOnlyCheckbox";
