import { TypographyPresentation, type TypographyPresentationOptions, } from "asana/web/ui/typography/presentation/typography_presentation";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export { type Align as TypographyAlign, type Overflow as TypographyOverflow, type TextColor as TypographyTextColor, type FontWeight as TypographyFontWeight, type Size as TypographySize, type NumericVariant as TypographyNumericVariant, type MaxLines as TypographyMaxLines, } from "asana/web/ui/typography/presentation/typography_presentation";
export type TypographyProps = Omit<TypographyPresentationOptions, "fontFamily"> & React.HTMLAttributes<HTMLSpanElement> & {
    children?: React.ReactNode;
};
export const Typography: React.ForwardRefComponent<HTMLSpanElement, TypographyProps> = pureComponent(React.forwardRef(({ children, ...props }, ref) => {
    return (<TypographyPresentation {...props} as="span" ref={ref}>
                    {children}
                </TypographyPresentation>);
}));
Typography.displayName = "Typography";
