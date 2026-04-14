import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useLabelBase } from "asana/web/ui/forms/label/label_base";
import { LabelPresentation } from "asana/web/ui/forms/label/label_presentation";
import { RequiredFieldIndicator } from "asana/web/ui/forms/label/required_field_indicator";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
    className?: string;
    isRequired?: boolean;
    children?: React.ReactNode;
    services: UiServiceSet;
}
export const Label: React.ForwardRefComponent<HTMLLabelElement, LabelProps> = pureComponent(React.forwardRef<HTMLLabelElement, LabelProps>(({ children, className, isRequired, services, ...domProps }, ref) => {
    const labelBase = useLabelBase({ as: "label", services, ref, ...domProps });
    return (<LabelPresentation {...labelBase} className={withHighlightSol(className)}>
                    {children}
                    {isRequired ? <RequiredFieldIndicator services={services}/> : null}
                </LabelPresentation>);
}));
Label.displayName = "Label";
