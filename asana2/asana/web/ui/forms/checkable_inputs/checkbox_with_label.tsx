import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { CheckableInputRowStructure, type CheckableInputRowStructureProps, } from "asana/web/ui/forms/checkable_inputs/checkable_input_row_structure";
import { Checkbox } from "asana/web/ui/forms/checkable_inputs/checkbox";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import * as UniqueId from "asana/web/ui/util/unique_id";
import React from "react";
export interface CheckboxWithLabelProps {
    className?: string;
    name?: string;
    children?: React.ReactNode;
    align?: CheckableInputRowStructureProps["align"];
    isChecked: boolean;
    isIndeterminate?: boolean;
    isDisabled?: boolean;
    onChange: React.FormEventHandler;
    onClickDiscouraged?: React.MouseEventHandler;
    services: UiServiceSet;
}
export const CheckboxWithLabel: React.ForwardRefComponent<HTMLInputElement, CheckboxWithLabelProps> = React.forwardRef<HTMLInputElement, CheckboxWithLabelProps>(({ className, children, isChecked, isIndeterminate, name, onChange, onClickDiscouraged, services, align = "top", isDisabled = false, }: CheckboxWithLabelProps, ref: React.Ref<HTMLInputElement>) => {
    const inputId = UniqueId.claim();
    return (<CheckableInputRowStructure className={withHighlightSol(cx("CheckboxWithLabel", className))} align={align} input={<Checkbox className={cx("CheckboxWithLabel-input", {
                "CheckboxWithLabel-input--alignTop": align === "top",
            })} ref={ref} name={name} id={inputId} checked={isChecked} disabled={isDisabled} isIndeterminate={isIndeterminate} onChange={onChange} onClick={onClickDiscouraged} services={services}/>}>
                {<label className={cx("CheckboxWithLabel-label", {
                "CheckboxWithLabel-label--enabled": !isDisabled,
                "CheckboxWithLabel-label--disabled": !!isDisabled,
            })} htmlFor={inputId} onClick={onClickDiscouraged}>
                        {children}
                    </label>}
            </CheckableInputRowStructure>);
});
CheckboxWithLabel.displayName = "CheckboxWithLabel";
