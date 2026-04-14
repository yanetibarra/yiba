import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { CheckableInputRowStructure, type CheckableInputRowStructureProps, } from "asana/web/ui/forms/checkable_inputs/checkable_input_row_structure";
import { LabelBase } from "asana/web/ui/forms/label/label_base";
import { Switch } from "asana/web/ui/forms/switch/switch";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { useUniqueId } from "asana/web/ui/util/unique_id";
import React from "react";
export interface SwitchWithLabelProps {
    className?: string;
    children?: React.ReactNode;
    align?: CheckableInputRowStructureProps["align"];
    isChecked: boolean;
    isDisabled?: boolean;
    setChecked: (checked: boolean) => void;
    services: UiServiceSet;
}
export const SwitchWithLabel: React.ForwardRefComponent<HTMLDivElement, SwitchWithLabelProps> = React.forwardRef<HTMLDivElement, SwitchWithLabelProps>(({ className, children, align = "top", isChecked, isDisabled, setChecked, services }, ref) => {
    const inputId = useUniqueId();
    const labelId = useUniqueId();
    const onClickLabel = () => {
        if (isDisabled) {
            return;
        }
        setChecked(!isChecked);
    };
    return (<CheckableInputRowStructure className={withHighlightSol(cx("SwitchWithLabel", className))} align={align} input={<Switch ref={ref} className={cx({
                "SwitchWithLabel-input--alignTop": align === "top",
            }, "SwitchWithLabel-input")} id={inputId} aria-labelledby={labelId} checked={isChecked} disabled={isDisabled} size="small" setChecked={setChecked} services={services}/>}>
                    <LabelBase as="span" htmlFor={inputId} id={labelId} onClick={onClickLabel} services={services}>
                        {children}
                    </LabelBase>
                </CheckableInputRowStructure>);
});
SwitchWithLabel.displayName = "SwitchWithLabel";
