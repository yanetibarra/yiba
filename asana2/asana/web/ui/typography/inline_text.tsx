import { TypographyPresentation, type TypographyPresentationProps, } from "asana/web/ui/typography/presentation/typography_presentation";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface InlineTextProps extends React.HTMLAttributes<HTMLSpanElement> {
    color?: TypographyPresentationProps["color"];
    fontWeight?: TypographyPresentationProps["fontWeight"];
    overflow?: TypographyPresentationProps["overflow"];
    size?: TypographyPresentationProps["size"];
    children: React.ReactNode;
}
export const InlineText: React.ForwardRefComponent<HTMLSpanElement, InlineTextProps> = pureComponent(React.forwardRef(({ color, fontWeight, overflow, size, children, ...domProps }, ref) => {
    return (<TypographyPresentation {...domProps} as="span" ref={ref} color={color} fontWeight={fontWeight} overflow={overflow} size={size}>
                    {children}
                </TypographyPresentation>);
}));
InlineText.displayName = "InlineText";
