import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface TextInputBaseProps extends React.InputHTMLAttributes<HTMLInputElement> {
    className?: string;
    type?: "text" | "password" | "number" | "date" | "tel" | "datetime-local" | "time" | "email";
    services: UiServiceSet;
}
export const TextInputBase: React.ForwardRefComponent<HTMLInputElement, TextInputBaseProps> = React.forwardRef<HTMLInputElement, TextInputBaseProps>(({ className, type = "text", services, ...inputProps }: TextInputBaseProps, ref: React.Ref<HTMLInputElement>) => {
    return (<input ref={ref} className={cx("TextInputBase", className)} type={type} {...inputProps}/>);
});
TextInputBase.displayName = "TextInputBase";
