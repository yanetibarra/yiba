import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { TypographyPresentation, type TypographyPresentationProps, } from "asana/web/ui/typography/presentation/typography_presentation";
import React from "react";
export interface ParagraphProps extends Omit<TypographyPresentationProps<"p">, "as" | "fontFamily"> {
    size?: TypographyPresentationProps["size"];
    children?: React.ReactNode;
}
export const Paragraph: React.ForwardRefComponent<HTMLParagraphElement, ParagraphProps> = React.forwardRef<HTMLParagraphElement, ParagraphProps>(({ size = "medium", children, className, ...typographyPresentationProps }, ref) => {
    return (<TypographyPresentation as="p" className={withHighlightSol(className)} size={size} ref={ref} {...typographyPresentationProps}>
                    {children}
                </TypographyPresentation>);
});
Paragraph.displayName = "Paragraph";
