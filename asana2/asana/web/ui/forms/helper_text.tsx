import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { type TypographyPresentationProps, TypographyPresentation, } from "asana/web/ui/typography/presentation/typography_presentation";
import React from "react";
export interface HelperTextProps extends Omit<TypographyPresentationProps<"div">, "color" | "size"> {
    children?: React.ReactNode;
    id?: string;
    isDisabled?: boolean;
}
export const HelperText: React.ForwardRefComponent<HTMLDivElement, HelperTextProps> = React.forwardRef<HTMLDivElement, HelperTextProps>(({ children, id, isDisabled, ...typographyProps }, ref) => {
    return (<TypographyPresentation {...typographyProps} as="div" color={!!isDisabled ? "disabled" : "weak"} size="small" id={id} ref={ref} className={withHighlightSol(typographyProps.className ?? "")}>
                    {children}
                </TypographyPresentation>);
});
HelperText.displayName = "HelperText";
