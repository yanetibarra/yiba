import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesProps } from "asana/web/ui/base/types";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { HeadingBase } from "asana/web/ui/typography/base/heading_base";
import { useBrandHeadingPresentation, type BrandHeadingPresentationOptions, } from "asana/web/ui/typography/presentation/brand_heading_presentation";
import type { TextColor as BrandHeadingTextColor, TextFontWeight as BrandHeadingFontWeight, } from "asana/web/ui/typography/presentation/typography_presentation";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export type { Align as BrandHeadingAlign, NumericVariant as BrandHeadingNumericVariant, Overflow as BrandHeadingOverflow, HeadingSize as BrandHeadingSize, } from "asana/web/ui/typography/presentation/typography_presentation";
export type { BrandHeadingTextColor, BrandHeadingFontWeight, BrandHeadingAs as BrandHeadingElement, };
export type BrandHeadingAs = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
type DefaultElement = "h1";
export type BrandHeadingProps<T extends BrandHeadingAs = DefaultElement> = TypesProps<BrandHeadingOptions<T>>;
export type BrandHeadingOptions<T extends BrandHeadingAs = DefaultElement> = BrandHeadingPresentationOptions<T> & {
    level: BrandHeadingAs;
};
export const brandHeadingLevelToStyle = {
    h1: { color: "default", fontWeight: "light" },
    h2: { color: "default", fontWeight: "normal" },
    h3: { color: "default", fontWeight: "medium" },
    h4: { color: "default", fontWeight: "medium" },
    h5: { color: "default", fontWeight: "medium" },
    h6: { color: "weak", fontWeight: "medium" },
} as const;
export const BrandHeading: Types<BrandHeadingOptions<"h1">> = createComponent<BrandHeadingOptions>(({ children, level, as = level, color = brandHeadingLevelToStyle[level].color, fontWeight = brandHeadingLevelToStyle[level].fontWeight, wrapStyle = "pretty", ...rest }) => {
    const props = useBrandHeadingPresentation({
        as,
        children,
        size: level,
        color,
        fontWeight,
        wrapStyle,
        ...rest,
    });
    return (<HeadingBase as={as} {...props} className={withHighlightSol(cx("BrandHeading", props.className))}>
                {props.children}
            </HeadingBase>);
});
BrandHeading.displayName = "BrandHeading";
