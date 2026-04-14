import type { ButtonElement } from "asana/web/ui/buttons/interfaces/button_prop_types";
import { type ThemeableButtonSize, type ThemeableButtonProps, ThemeableButton, } from "asana/web/ui/buttons/presentation/themeable_button";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { InlineText } from "asana/web/ui/typography/inline_text";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export type FormElementButtonStyle = "secondary" | "subtle";
export type FormElementButtonSize = ThemeableButtonSize;
export interface FormElementButtonProps extends Omit<ThemeableButtonProps, "style"> {
    style?: FormElementButtonStyle;
}
export const FormElementButton: React.ForwardRefComponent<ButtonElement, FormElementButtonProps> = React.forwardRef<ButtonElement, FormElementButtonProps>(({ style = "secondary", ...props }, ref) => {
    return (<ThemeableButton {...props} ref={ref} className={withHighlightSol(cx({
            "FormElementButton--subtleButton": style !== "secondary" && !props["aria-invalid"],
            "FormElementButton--subtleButtonIsInvalid": style !== "secondary" && !!props["aria-invalid"],
            "FormElementButton--secondaryButton": style === "secondary" && !props["aria-invalid"],
            "FormElementButton--secondaryButtonIsInvalid": style === "secondary" && !!props["aria-invalid"],
        }, "FormElementButton", props.className))}>
                    <InlineText className="FormElementButton-label" overflow="truncate">
                        {props.children}
                    </InlineText>
                </ThemeableButton>);
});
FormElementButton.displayName = "FormElementButton";
