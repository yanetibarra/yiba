import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface BaseTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    className?: string;
    services: UiServiceSet;
}
export const BaseTextarea: React.ForwardRefComponent<HTMLTextAreaElement, BaseTextareaProps> = React.forwardRef<HTMLTextAreaElement, BaseTextareaProps>(({ className, services, ...textareaProps }: BaseTextareaProps, ref: React.Ref<HTMLTextAreaElement>) => {
    return (<textarea ref={ref} className={cx("BaseTextarea", className)} {...textareaProps}/>);
});
BaseTextarea.displayName = "BaseTextarea";
