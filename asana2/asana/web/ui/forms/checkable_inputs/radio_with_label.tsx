import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { CheckableInputRowStructure, type CheckableInputRowStructureProps, } from "asana/web/ui/forms/checkable_inputs/checkable_input_row_structure";
import { Radio } from "asana/web/ui/forms/checkable_inputs/radio";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import * as UniqueId from "asana/web/ui/util/unique_id";
import React from "react";
export interface RadioWithLabelProps {
    className?: string;
    children?: React.ReactNode;
    align?: CheckableInputRowStructureProps["align"];
    isChecked: boolean;
    isDisabled?: boolean;
    name: string;
    onChange: () => any;
    services: UiServiceSet;
    id?: string;
    ariaDescribedBy?: string;
}
export const RadioWithLabel: React.ForwardRefComponent<HTMLInputElement, RadioWithLabelProps> = React.forwardRef<HTMLInputElement, RadioWithLabelProps>(({ className, children, isChecked, name, onChange, services, id: idProp, ariaDescribedBy, align = "top", isDisabled = false, }: RadioWithLabelProps, ref: React.Ref<HTMLInputElement>) => {
    const defaultId = UniqueId.useUniqueId();
    const id = idProp ?? defaultId;
    return (<CheckableInputRowStructure className={withHighlightSol(cx("RadioWithLabel", className))} align={align} input={<Radio className={cx("RadioWithLabel-input", {
                "RadioWithLabel-input--alignTop": align === "top",
            })} ref={ref} id={id} aria-describedby={ariaDescribedBy} checked={isChecked} disabled={isDisabled} name={name} onChange={onChange} services={services}/>}>
                    <label className={cx("RadioWithLabel-label", {
            "RadioWithLabel-label--enabled": !isDisabled,
            "RadioWithLabel-label--disabled": isDisabled,
        })} htmlFor={id}>
                        {children}
                    </label>
                </CheckableInputRowStructure>);
});
RadioWithLabel.displayName = "RadioWithLabel";
