import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { type TypographyPresentationProps, TypographyPresentation, } from "asana/web/ui/typography/presentation/typography_presentation";
import React from "react";
export interface ErrorTextProps extends Omit<TypographyPresentationProps<"div">, "color" | "role"> {
    children?: React.ReactNode;
    size?: ErrorTextSize;
}
export type ErrorTextSize = Extract<TypographyPresentationProps<"div">["size"], "small" | "medium">;
export const ErrorText: React.ForwardRefComponent<HTMLDivElement, ErrorTextProps> = React.forwardRef<HTMLDivElement, ErrorTextProps>(({ children, size = "small", ...typographyProps }, ref) => {
    return (<TypographyPresentation {...typographyProps} as="div" color="danger" role="alert" size={size} ref={ref} className={withHighlightSol(typographyProps.className ?? "")}>
                    {children}
                </TypographyPresentation>);
});
ErrorText.displayName = "ErrorText";
