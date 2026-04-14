import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesProps } from "asana/web/ui/base/types";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { HeadingBase } from "asana/web/ui/typography/base/heading_base";
import { type TextColor as HeadingTextColor, type TextFontWeight as HeadingFontWeight, useTypographyPresentation, type TypographyPresentationOptions, type WrapStyle, } from "asana/web/ui/typography/presentation/typography_presentation";
import React from "react";
export type { Align as HeadingAlign, NumericVariant as HeadingNumericVariant, Overflow as HeadingOverflow, HeadingSize, } from "asana/web/ui/typography/presentation/typography_presentation";
export type { HeadingTextColor, HeadingFontWeight, HeadingAs as HeadingElement };
export type HeadingAs = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
type DefaultElement = "h1";
export type HeadingProps<T extends HeadingAs = DefaultElement> = TypesProps<HeadingOptions<T>>;
export type HeadingOptions<T extends HeadingAs = DefaultElement> = Omit<TypographyPresentationOptions<T>, "fontFamily"> & {
    level: HeadingAs;
    children?: React.ReactNode;
    color?: HeadingTextColor;
    fontWeight?: HeadingFontWeight;
    wrapStyle?: WrapStyle;
};
export const levelToStyle = {
    h1: { color: "default", fontWeight: "light" },
    h2: { color: "default", fontWeight: "normal" },
    h3: { color: "default", fontWeight: "medium" },
    h4: { color: "default", fontWeight: "medium" },
    h5: { color: "default", fontWeight: "medium" },
    h6: { color: "weak", fontWeight: "medium" },
} as const;
export const Heading: Types<HeadingOptions<"h1">> = createComponent<HeadingOptions>(({ children, level, as = level, color = levelToStyle[level].color, fontWeight = levelToStyle[level].fontWeight, wrapStyle = "pretty", ...rest }) => {
    const props = useTypographyPresentation({
        as,
        children,
        size: level,
        color,
        fontWeight,
        wrapStyle,
        ...rest,
    });
    return (<HeadingBase as={as} {...props} className={withHighlightSol(props.className)}>
                {props.children}
            </HeadingBase>);
});
Heading.displayName = "Heading";
