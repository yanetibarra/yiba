import { ScreenReaderOnly } from "asana/web/ui/a11y/screen_reader_only";
import { type RadioBaseProps, RadioBase } from "asana/web/ui/forms/checkable_inputs/radio_base";
import React from "react";
export interface CustomRadioButtonProps extends Omit<RadioBaseProps, "onChange" | "onMouseEnter"> {
    className?: string;
    onBlur: React.FocusEventHandler<HTMLInputElement>;
    onFocus: React.FocusEventHandler<HTMLInputElement>;
    onChange: React.FormEventHandler<HTMLInputElement | HTMLLabelElement>;
    onMouseEnter?: React.MouseEventHandler<HTMLLabelElement>;
    tabIndex?: number;
    labelRef?: React.RefObject<HTMLLabelElement>;
}
export const CustomRadioButton: React.ForwardRefComponent<HTMLInputElement, React.PropsWithChildren<CustomRadioButtonProps>> = React.forwardRef<HTMLInputElement, React.PropsWithChildren<CustomRadioButtonProps>>(({ className, onBlur, onFocus, onChange, onMouseEnter, tabIndex, children, labelRef, ...baseProps }, ref) => {
    const onClickLabel = (event: React.MouseEvent<HTMLLabelElement>) => {
        event.stopPropagation();
        onChange(event);
    };
    return (<label ref={labelRef} className={className} onClick={tabIndex === -1 ? onClickLabel : undefined} onMouseEnter={onMouseEnter}>
                <ScreenReaderOnly {...baseProps} as={RadioBase} ref={ref} onBlur={onBlur} onChange={onChange} onFocus={onFocus} tabIndex={tabIndex}/>
                {children}
            </label>);
});
CustomRadioButton.displayName = "CustomRadioButton";
