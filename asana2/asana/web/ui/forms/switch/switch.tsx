import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { SwitchBase } from "asana/web/ui/forms/switch/switch_base";
import { type SwitchPresentationSize, SwitchPresentation, } from "asana/web/ui/forms/switch/switch_presentation";
import type { SwitchStateState } from "asana/web/ui/forms/switch/switch_state";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export type SwitchSize = SwitchPresentationSize;
export interface SwitchProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
    checked: boolean;
    setChecked: (checked: boolean) => void;
    disabled?: boolean;
    size?: SwitchSize;
    services: UiServiceSet;
}
export const Switch: React.ForwardRefComponent<HTMLDivElement, SwitchProps> = React.forwardRef<HTMLDivElement, SwitchProps>(({ className, checked, setChecked, disabled, size, services, ...baseProps }, ref) => {
    const state: SwitchStateState = {
        checked,
        setChecked,
    };
    return (<SwitchBase as={SwitchPresentation} className={withHighlightSol(cx("Switch", className))} isSelected={checked} isDisabled={disabled} size={size} state={state} ref={ref} disabled={disabled} services={services} {...baseProps}/>);
});
Switch.displayName = "Switch";
