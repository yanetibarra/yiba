import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { TypographyPresentation, type TypographyPresentationProps, } from "asana/web/ui/typography/presentation/typography_presentation";
import React from "react";
export interface StrongTextProps extends Omit<TypographyPresentationProps<"strong">, "fontWeight" | "fontFamily"> {
    children?: React.ReactNode;
}
type StrongTextElement = HTMLElement;
export const StrongText: React.ForwardRefComponent<StrongTextElement, StrongTextProps> = React.forwardRef<StrongTextElement, StrongTextProps>(({ children, ...typographyPresentationProps }, ref) => {
    return (<TypographyPresentation {...typographyPresentationProps} as="strong" fontWeight="bold" ref={ref} className={withHighlightSol(typographyPresentationProps.className ?? "")}>
                    {children}
                </TypographyPresentation>);
});
StrongText.displayName = "StrongText";
