import { ScreenReaderOnly } from "asana/web/ui/a11y/screen_reader_only";
import { type CheckboxBaseProps, CheckboxBase, } from "asana/web/ui/forms/checkable_inputs/checkbox_base";
import cx from "asana/web/ui/util/class_names";
import * as UniqueId from "asana/web/ui/util/unique_id";
import React from "react";
export interface CustomCheckboxButtonProps extends CheckboxBaseProps {
    className?: string;
    id?: string;
    onChange: React.ChangeEventHandler<HTMLInputElement>;
    value: string;
    children?: React.ReactNode;
}
export const CustomCheckboxButton: React.ForwardRefComponent<HTMLInputElement, React.PropsWithChildren<CustomCheckboxButtonProps>> = React.forwardRef<HTMLInputElement, React.PropsWithChildren<CustomCheckboxButtonProps>>(({ className, id: idProp, onChange: onChangeProp, value, children, ...baseProps }, ref) => {
    const defaultId = UniqueId.useUniqueId();
    const id = idProp ?? defaultId;
    const onChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        event.stopPropagation();
        onChangeProp(event);
    };
    return (<label className={cx(className, "CustomCheckboxButton")} htmlFor={id}>
                <ScreenReaderOnly {...baseProps} as={CheckboxBase} ref={ref} id={id} value={value} onChange={onChange}/>
                {children}
            </label>);
});
CustomCheckboxButton.displayName = "CustomCheckboxButton";
