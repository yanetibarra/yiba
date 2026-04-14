import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { TypographyPresentation, type TypographyPresentationProps, } from "asana/web/ui/typography/presentation/typography_presentation";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface MarkTextProps extends Omit<TypographyPresentationProps<"mark">, "fontWeight" | "fontFamily"> {
    children?: React.ReactNode;
    className?: string;
}
export type MarkTextColor = TypographyPresentationProps<"mark">["color"];
type MarkTextElement = HTMLElement;
export const MarkText: React.ForwardRefComponent<MarkTextElement, MarkTextProps> = React.forwardRef<MarkTextElement, MarkTextProps>(({ className, children, ...typographyPresentationProps }, ref) => {
    return (<TypographyPresentation as="mark" className={withHighlightSol(cx("MarkText", className))} fontWeight="bold" ref={ref} {...typographyPresentationProps}>
            {children}
        </TypographyPresentation>);
});
MarkText.displayName = "MarkText";
